// Separate entry point. The release executable contains no test switches.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;

namespace Raeveoen
{
    static class Smoke
    {
        [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr hwnd);
        [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
        [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr hwnd, uint command);

        static readonly string Root = AppDomain.CurrentDomain.BaseDirectory;
        const string Stub = @"<!doctype html><meta charset=utf-8><style>body{margin:0}</style>
            <canvas id=stage width=800 height=450 style='width:100%;height:100vh'></canvas>
            <script>
            const c=document.querySelector('canvas').getContext('2d');
            c.fillStyle='#175c8a'; c.fillRect(0,0,800,450);
            c.fillStyle='#ffe661'; c.beginPath(); c.arc(400,225,120,0,2*Math.PI); c.fill();
            const img = new Image();
            img.onload=()=>{c.drawImage(img,10,10);window.islandReady=true;};
            img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns=""http://www.w3.org/2000/svg"" width=""140"" height=""70""><path fill=""white"" d=""M0 0h140v70H0Z""/></svg>');
            fetch('https://raeveoen.invalid/disabled').catch(()=>window.blocked=true);
            </script>";

        static void Check(bool success, string name)
        {
            if (!success) throw new Exception(name);
            Console.WriteLine("OK  " + name);
        }

        static void TestArguments()
        {
            IntPtr parent;
            Check(Program.Parse(new string[0], out parent) == Mode.Full, "No arguments");
            Check(Program.Parse(new[] {"/S"}, out parent) == Mode.Full, "/S");
            Check(Program.Parse(new[] {"/p", "492"}, out parent) == Mode.Preview &&
                parent.ToInt64() == 492, "/p HWND");
            Check(Program.Parse(new[] {"-P:0x1EC"}, out parent) == Mode.Preview &&
                parent.ToInt64() == 492, "-P:0x1EC");
            Check(Program.Parse(new[] {"/p:0"}, out parent) == Mode.Invalid, "Invalid HWND");
            Check(Program.Parse(new[] {"/c:123"}, out parent) == Mode.Info, "/c:123");
            Check(Program.Parse(new[] {"/other"}, out parent) == Mode.Invalid, "Unknown mode");
            Check(!Session.Moved(new Point(10,20),new Point(16,14)) &&
                Session.Moved(new Point(10,20),new Point(17,14)), "Six pixel tolerance");
            Check(Session.IsInput(0x100) && Session.IsInput(0x104) && Session.IsInput(0x201) &&
                Session.IsInput(0x204) && Session.IsInput(0x207) && Session.IsInput(0x20A) &&
                Session.IsInput(0x246) && !Session.IsInput(0x200), "Input dispatch");
        }

        static async Task WaitFor(Func<bool> test)
        {
            for (int i = 0; i < 160; i++)
            {
                if (test()) return;
                await Task.Delay(80);
            }
            throw new TimeoutException("Timed out waiting for the host.");
        }

        static async Task TestPage(CoreWebView2Environment env, Form owner, byte[] html,
                                   string name, bool stub)
        {
            Rectangle bounds;
            Check(Session.PreviewBounds(owner.Handle, out bounds), "Preview client size");
            using (var view = new Surface(owner.Handle, bounds, false))
            {
                view.Show();
                Check(GetParent(view.Handle) == owner.Handle && !IsWindowVisible(view.Handle),
                    "Child of hidden test window");
                bool failed = false;
                await view.LoadPage(env, html, () => { failed = true; });
                await WaitFor(() => failed || view.Ready);
                var web = view.Web;
                Check(!failed && web.Source == LocalPage.Url, name + " loaded " + web.Source);
                Check(web.IsMuted && !web.Settings.AreHostObjectsAllowed &&
                    !web.Settings.IsWebMessageEnabled && !web.Settings.AreDevToolsEnabled &&
                    !web.Settings.AreDefaultContextMenusEnabled && !web.Settings.AreBrowserAcceleratorKeysEnabled,
                    "Muted, no bridge, no developer UI");
                Check(web.Profile.IsInPrivateModeEnabled, "InPrivate view");
                const string ready = "window.islandReady===true && location.hash==='#saver' && !!document.querySelector('canvas#stage')";
                for (int i = 0; i < 150 && await web.ExecuteScriptAsync(ready) != "true"; i++)
                    await Task.Delay(80);
                Console.WriteLine(await web.ExecuteScriptAsync(
                    "({visible:document.visibilityState,viewport:[innerWidth,innerHeight],ready:window.islandReady})"));
                Check(await web.ExecuteScriptAsync(ready) == "true", name + " canvas ready");
                if (stub)
                    Check(await web.ExecuteScriptAsync("window.blocked===true") == "true", "CSP blocked fetch");
                await Task.Delay(550);
                string path = Path.Combine(Root, name + ".png");
                using (var stream = File.Create(path))
                    await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png, stream);
                using (var capture = new Bitmap(path))
                {
                    Check(capture.Size == bounds.Size, "Captured " + capture.Width + "x" + capture.Height);
                    Check(capture.GetPixel(24,22) != capture.GetPixel(capture.Width/2,capture.Height/2),
                        "Visible pixels");
                }
                bool cancelled = false;
                web.NavigationStarting += (s, e) => { cancelled = e.Cancel; };
                web.Navigate("https://raeveoen.invalid/blocked");
                await Task.Delay(250);
                Check(cancelled && web.Source == LocalPage.Url, "Other navigation cancelled");
            }
        }

        static async Task TestReadiness(CoreWebView2Environment env, Form owner)
        {
            // Both documents navigate successfully. The second one deliberately
            // withholds the boolean signal that follows the first painted frame.
            const string waiting = "<!doctype html><script>window.islandReady='true'</script>";
            using (var drawn = new Surface(owner.Handle, new Rectangle(0,0,320,180), false))
            using (var delayed = new Surface(owner.Handle, new Rectangle(320,0,320,180), false))
            {
                drawn.Show();
                delayed.Show();
                bool failed = false;
                await Task.WhenAll(drawn.LoadPage(env, Encoding.UTF8.GetBytes(Stub), () => failed = true),
                                   delayed.LoadPage(env, Encoding.UTF8.GetBytes(waiting), () => failed = true));
                await WaitFor(() => failed || (drawn.Ready && delayed.Loaded));
                await Task.Delay(250);
                Check(!failed && drawn.Ready && delayed.Loaded && !delayed.Ready,
                      "A loaded but blank second display is still waiting for its own first frame");
                await delayed.Web.ExecuteScriptAsync("window.islandReady = true");
                await WaitFor(() => failed || delayed.Ready);
                Check(!failed && drawn.Ready && delayed.Ready, "Both displays reported readiness independently");
            }
        }

        static async Task TestPair(CoreWebView2Environment env, Form owner, byte[] html)
        {
            owner.ClientSize = new Size(950, 420);
            using (var left = new Surface(owner.Handle, new Rectangle(0,0,640,360), false))
            using (var right = new Surface(owner.Handle, new Rectangle(640,0,310,420), false))
            {
                left.Show();
                right.Show();
                bool failed = false;
                var firstRecord=IslandRecord.Begin();firstRecord[2]=25000;firstRecord[1]=7;
                var secondRecord=IslandRecord.Begin();secondRecord[2]=137000;secondRecord[1]=23;
                secondRecord[9]=20000;secondRecord[11]=4070908800000L;
                await Task.WhenAll(left.LoadPage(env, html, () => { failed = true; },firstRecord),
                                   right.LoadPage(env, html, () => { failed = true; },secondRecord));
                await WaitFor(() => failed || (left.Ready && right.Ready));
                Check(!failed, "Two concurrent WebView2 surfaces");
                const string ready = "window.islandReady===true";
                foreach (Surface surface in new[] { left, right })
                {
                    for (int i = 0; i < 150 && await surface.Web.ExecuteScriptAsync(ready) != "true"; i++)
                        await Task.Delay(80);
                    Check(await surface.Web.ExecuteScriptAsync(ready) == "true",
                        "Rendered " + surface.Width + "x" + surface.Height);
                }
                var liveLeft=IslandRecord.Parse(await left.Web.ExecuteScriptAsync(IslandRecord.Read));
                var liveRight=IslandRecord.Parse(await right.Web.ExecuteScriptAsync(IslandRecord.Read));
                Check(liveLeft!=null && liveRight!=null && liveLeft[1]==7 && liveRight[1]==23 &&
                    liveLeft[2]<137000 && liveRight[2]>=137000 && liveLeft[9]==-1 && liveRight[9]==20000,
                    "Each display reads its own starting state");
                Check(liveRight[11]>=secondRecord[0] && liveRight[11]<=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
                    "A clock change preserves the boat and corrects future mail");
                // Compare actual canvas pixels, independently on each display.
                const string frame = "(()=>{const c=document.createElement('canvas');c.width=128;c.height=72;" +
                    "c.getContext('2d').drawImage(document.querySelector('#stage'),0,0,128,72);return c.toDataURL();})()";
                var before = await Task.WhenAll(left.Web.ExecuteScriptAsync(frame), right.Web.ExecuteScriptAsync(frame));
                await Task.Delay(850);
                var after = await Task.WhenAll(left.Web.ExecuteScriptAsync(frame), right.Web.ExecuteScriptAsync(frame));
                var leftAgain=IslandRecord.Parse(await left.Web.ExecuteScriptAsync(IslandRecord.Read));
                var rightAgain=IslandRecord.Parse(await right.Web.ExecuteScriptAsync(IslandRecord.Read));
                Check(leftAgain!=null && rightAgain!=null && leftAgain[2]>liveLeft[2]+100 &&
                      rightAgain[2]>liveRight[2]+100 && leftAgain[9]==-1 && rightAgain[9]==20000,
                      "Live progress is visible before a browser storage checkpoint");
                Check(before[0] != after[0] && before[1] != after[1], "Animation advanced on both canvases");
            }
        }

        static async Task TestExecutable(byte[] html)
        {
            // Exercise the actual release binary, always as a child of a never-shown window.
            string exe = Path.Combine(Root, "Raeveoen.scr");
            File.Copy(Path.Combine(Root, "..", "dist", "Raeveoen.scr"), exe, true);
            File.WriteAllBytes(Path.Combine(Root, "Raeveoen.html"), html);
            using (var owner = new Form())
            {
                owner.ShowInTaskbar = false;
                owner.StartPosition = FormStartPosition.Manual;
                owner.FormBorderStyle = FormBorderStyle.None;
                owner.SetBounds(-29000,-29000,224,126);
                IntPtr hwnd = owner.Handle;
                var start = new ProcessStartInfo(exe, "/p " + hwnd.ToInt64());
                start.CreateNoWindow = true;
                start.WindowStyle = ProcessWindowStyle.Hidden;
                start.UseShellExecute = false;
                start.WorkingDirectory = Root;
                start.EnvironmentVariables["WEBVIEW2_USER_DATA_FOLDER"] = Path.Combine(Root, "preview-profile");
                using (var child = Process.Start(start))
                {
                    try
                    {
                        const uint firstChild = 5;
                        await WaitFor(() => child.HasExited || GetWindow(hwnd, firstChild) != IntPtr.Zero);
                        Check(!child.HasExited, "Release .scr process started in /p mode");
                        IntPtr view = GetWindow(hwnd, firstChild);
                        Check(!IsWindowVisible(view) && GetParent(view) == hwnd, "Release preview hidden and attached");
                        await WaitFor(() => child.HasExited ||
                            GetWindow(GetWindow(view, firstChild), firstChild) != IntPtr.Zero);
                        Check(!child.HasExited, "Native WebView child created");
                        await Task.Delay(1300);
                        Rectangle size;
                        Check(Session.PreviewBounds(view, out size) && size.Size == owner.ClientSize,
                            "Preview size");
                        owner.ClientSize = new Size(352, 198);
                        await Task.Delay(550);
                        Check(Session.PreviewBounds(view, out size) && size.Size == owner.ClientSize,
                            "Preview follows parent resize");
                        owner.Close();
                        await WaitFor(() => child.HasExited);
                        Check(child.ExitCode == 0, "Preview closes with its owner");
                    }
                    finally
                    {
                        if (!child.HasExited)
                        {
                            owner.Close();
                            if (!child.WaitForExit(3000)) child.Kill();
                        }
                    }
                }
            }
        }

        static async Task TestMemory(CoreWebView2Environment env,Form owner,byte[] html)
        {
            var a=IslandRecord.Parse("[1730123456789,4,125000,3,20000,64000,120000,1]");
            var b=IslandRecord.Parse("[1730123456789,4,122000,3,-1,61000,110000,1,111000,120000,121000,1730123530123]");
            Check(a!=null && b!=null && IslandRecord.Parse("[1,2,3]")==null &&
                  IslandRecord.Parse("[1730123456789,4,125000,3,20000,64000,999000,1]")==null &&
                  IslandRecord.Parse("invalid")==null,"Only valid island records");
            Check(a.Length==12 && a[11]==-1 && a[9]==-1,"Old record imported without inventing post");
            Check(IslandRecord.Parse("[1730123456789,4,122000,3,-1,61000,110000,1,111000,120000,121000,-1]")==null &&
                  IslandRecord.Parse("[1730123456789,4,122000,3,-1,61000,110000,1,111000,120000,123000,1730123530123]")==null,"Only a complete envelope is accepted");
            var merged=IslandRecord.Merge(a,b);
            Check(merged[2]==125000 && merged[4]==20000 && merged[5]==61000 && merged[6]==120000, "Two screens share progress without double-counting time");
            var filename=Path.Combine(Root,"memory-test.txt");
            IslandRecord.Save(filename,b);IslandRecord.Save(filename,merged);
            var restore=IslandRecord.Load(filename);
            Check(restore!=null && restore[4]==20000 && restore[6]==120000,"Read back updated island file");
            for(int count=0;count<2;count++)using(var view=new Surface(owner.Handle,new Rectangle(0,0,640,360),false))
            {
                view.Show();bool failed=false;
                await view.LoadPage(env,html,()=>{failed=true;},restore);
                await WaitFor(()=>failed||view.Loaded);
                Check(!failed&&view.Web.Profile.IsInPrivateModeEnabled,"Restored private island");
                for(int i=0;i<130&&await view.Web.ExecuteScriptAsync("window.islandReady===true")!="true";i++)
                   await Task.Delay(90);
                var state=await view.Web.ExecuteScriptAsync(IslandRecord.Read);
                Console.WriteLine("WebView state "+state+" / "+await view.Web.ExecuteScriptAsync("location.href"));
                var actual=IslandRecord.Parse(state);
                Check(actual!=null && actual[0]==restore[0] && actual[1]==4 && actual[2]>=restore[2] &&
                  actual[3]==3 && actual[4]==20000 && actual[5]==61000 && actual[6]==120000 && actual[7]==1 &&
                    actual[8]==111000 && actual[9]==120000 && actual[10]==121000 && actual[11]==1730123530123,
                  "All memories intact after reopening");
                restore=actual;
            }
        }

        static async Task Run(Form owner)
        {
            TestArguments();
            var env = await LocalPage.Create(Path.Combine(Root,"profile"));
            Console.WriteLine("WebView2 Runtime " + env.BrowserVersionString);
            await TestPage(env, owner, Encoding.UTF8.GetBytes(Stub), "stub", true);
            await TestReadiness(env, owner);
            string path = Path.Combine(Root,"..","dist","Raeveoen.html");
            if (File.Exists(path))
            {
                byte[] html = File.ReadAllBytes(path);
                Console.WriteLine("Raeveoen.html, bytes " + html.Length);
                await TestPage(env, owner, html, "saver", false);
                owner.ClientSize = new Size(224, 126);
                await TestPage(env, owner, html, "mini", false);
                await TestPair(env, owner, html);
                await TestMemory(env,owner,html);
            }
            else Console.WriteLine("No dist/Raeveoen.html available. Tested the fixture only.");
            await TestExecutable(File.Exists(path) ? File.ReadAllBytes(path) : Encoding.UTF8.GetBytes(Stub));
        }

        [STAThread]
        static int Main()
        {
            Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException);
            Application.EnableVisualStyles();
            int result = 1;
            using (var owner = new Form())
            {
                owner.ShowInTaskbar = false;
                owner.StartPosition = FormStartPosition.Manual;
                owner.FormBorderStyle = FormBorderStyle.None;
                owner.SetBounds(-29000,-29000,960,540);
                IntPtr ignored = owner.Handle;
                owner.BeginInvoke((Action)(async delegate {
                    try { await Run(owner); result = 0; }
                    catch (Exception ex) { Console.Error.WriteLine(ex); }
                    finally { Application.ExitThread(); }
                }));
                Application.Run();
            }
            return result;
        }
    }
}
