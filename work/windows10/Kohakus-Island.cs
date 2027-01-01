using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;

[assembly: AssemblyTitle("Kohaku’s Island 1.0 · The Fourth Cup")]
[assembly: AssemblyDescription("A silent screensaver featuring Kohaku, Kani and Sumi")]
[assembly: AssemblyProduct("Kohaku’s Island 1.0 · The Fourth Cup")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace Raeveoen
{
    enum Mode { Invalid, Full, Preview, Settings }

    static class Program
    {
        internal const string Title = "Kohaku’s Island 1.0 · The Fourth Cup";
        internal static Mode Parse(string[] args, out IntPtr parent)
        {
            parent = IntPtr.Zero;
            if (args.Length == 0) return Mode.Full;
            string[] arg = args[0].Trim().Split(new[] { ':' }, 2);
            string flag = arg[0].ToLowerInvariant();
            if ((flag == "/s" || flag == "-s") && arg.Length == 1 && args.Length == 1)
                return Mode.Full;
            bool settings = flag == "/c" || flag == "-c";
            if (!settings && flag != "/p" && flag != "-p") return Mode.Invalid;
            string raw = arg.Length > 1 ? arg[1] : args.Length > 1 ? args[1] : "";
            bool hex = raw.StartsWith("0x", StringComparison.OrdinalIgnoreCase);
            long handle;
            if (!long.TryParse(hex ? raw.Substring(2) : raw, hex ? NumberStyles.HexNumber :
                NumberStyles.Integer, CultureInfo.InvariantCulture, out handle) || handle <= 0)
                return settings ? Mode.Settings : Mode.Invalid;
            parent = new IntPtr(handle);
            return settings ? Mode.Settings : Mode.Preview;
        }

        [STAThread]
        static int Main(string[] args)
        {
            IntPtr parent;
            Mode mode = Parse(args, out parent);
            if (mode == Mode.Invalid) return 2;
            try
            {
                Application.SetUnhandledExceptionMode(UnhandledExceptionMode.CatchException);
                Application.EnableVisualStyles();
                string path = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Kohakus-Island.html");
                string profile = Path.Combine(Environment.GetFolderPath(
                    Environment.SpecialFolder.LocalApplicationData), "Raeveoen", "WebView2");
                if (mode == Mode.Settings)
                {
                    using (var dialog = new SettingsDialog(profile, path))
                        dialog.Open(parent);
                    return 0;
                }
                if (!File.Exists(path)) return 3;
                using (var session = new Session(parent, File.ReadAllBytes(path), profile))
                {
                    Application.ThreadException += delegate { session.Stop(4); };
                    if (session.Begin()) Application.Run(session);
                    return session.Result;
                }
            }
            catch (Exception) { return 4; } // Never keep a modal error above a desktop.
        }
    }

    // One environment per session. Only the single bundled document is served.
    // No directory mapping, file: access, local HTTP listener or page-to-app bridge.
    static class LocalPage
    {
        const string Document = "https://raeveoen.invalid/Raeveoen.html";
        internal const string Url = Document + "#saver";
        const string Headers =
            "Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\n" +
            "X-Content-Type-Options: nosniff\r\nReferrer-Policy: no-referrer\r\n" +
            "X-DNS-Prefetch-Control: off\r\nContent-Security-Policy: default-src 'none'; " +
            "script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; " +
            "font-src data:; media-src data: blob:; connect-src data: blob:; " +
            "base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

        internal static Task<CoreWebView2Environment> Create(string profile)
        {
            CoreWebView2Environment.SetLoaderDllFolderPath(AppDomain.CurrentDomain.BaseDirectory);
            var options = new CoreWebView2EnvironmentOptions();
            options.AreBrowserExtensionsEnabled = false;
            options.ReleaseChannels = CoreWebView2ReleaseChannels.Stable;
            return CoreWebView2Environment.CreateAsync(null, profile, options);
        }

        internal static void Open(CoreWebView2Environment env, CoreWebView2 web, byte[] html,
                                  Action<bool> completed)
        {
            var settings = web.Settings;
            settings.AreHostObjectsAllowed = false;
            settings.IsWebMessageEnabled = false;
            settings.AreDevToolsEnabled = false;
            settings.AreBrowserAcceleratorKeysEnabled = false;
            settings.AreDefaultContextMenusEnabled = false;
            settings.AreDefaultScriptDialogsEnabled = false;
            settings.IsStatusBarEnabled = false;
            settings.IsBuiltInErrorPageEnabled = false;
            settings.IsGeneralAutofillEnabled = false;
            settings.IsPasswordAutosaveEnabled = false;
            settings.IsZoomControlEnabled = false;
            settings.IsPinchZoomEnabled = false;
            settings.IsSwipeNavigationEnabled = false;
            web.IsMuted = true;
            web.PermissionRequested += (s, e) => e.State = CoreWebView2PermissionState.Deny;
            web.NewWindowRequested += (s, e) => e.Handled = true;
            web.LaunchingExternalUriScheme += (s, e) => e.Cancel = true;
            web.DownloadStarting += (s, e) => e.Cancel = true;
            web.FrameNavigationStarting += (s, e) => e.Cancel = true;
            bool started = false;
            ulong navigation = 0;
            web.NavigationStarting += (s, e) => {
                if (started || e.Uri != Url) { e.Cancel = true; return; }
                started = true;
                navigation = e.NavigationId;
            };
            web.NavigationCompleted += (s, e) => {
                if (e.NavigationId == navigation) completed(e.IsSuccess && web.Source == Url);
            };
            web.ProcessFailed += (s, e) => {
                if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.BrowserProcessExited ||
                    e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited ||
                    e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessUnresponsive)
                    completed(false);
            };
            web.AddWebResourceRequestedFilter("*", CoreWebView2WebResourceContext.All,
                                               CoreWebView2WebResourceRequestSourceKinds.All);
            web.WebResourceRequested += (s, e) => {
                string url = e.Request.Uri;
                bool allowed = (url == Document || url == Url) && e.Request.Method == "GET" &&
                               e.ResourceContext == CoreWebView2WebResourceContext.Document;
                e.Response = allowed
                    ? env.CreateWebResourceResponse(new MemoryStream(html, false), 200, "OK", Headers)
                    : env.CreateWebResourceResponse(null, 403, "Forbidden", "Cache-Control: no-store");
            };
            web.Navigate(Url);
        }
    }

    // The host checkpoints a fixed list of integers, never browser data or arbitrary text.
    // InPrivate, the isolated origin and the ban on page-initiated messages stay in force.
    static class IslandRecord
    {
        internal const string Name = "oens-minder-10.txt";
        const int Capacity = 320;
        internal const int Count = 23;
        internal const string Read = @"(()=>{
            try{
                if(!window.islandReady)return null;
                const m=window.islandSnapshot();
                const ms=x=>x==null?-1:Math.round(x*1000);
                const album=(mask,date)=>Number.isInteger(mask)&&mask>=0&&mask<=32767&&
                    (mask===0?date===null:Number.isSafeInteger(date)&&date>0);
                if(!m || m.schema!==10 || !Number.isInteger(m.picnic) || m.picnic<0 || m.picnic>1023 ||
                    m.lastVisit!==null && (!Number.isSafeInteger(m.lastVisit) || m.lastVisit<1) ||
                    !album(m.friends,m.met) || !album(m.reef,m.shoreAt) ||
                    !album(m.nightbook,m.nestAt) || !Number.isInteger(m.rituals) || m.rituals<0 ||
                    m.rituals>31 || !album(m.rituals&1,m.waveAt) || !album(m.rituals&2,m.imprintAt))return null;
                return [m.birth,m.offset,ms(m.seconds),m.stories,ms(m.boot),ms(m.crown),ms(m.castle),m.builds,
                    ms(m.shell),ms(m.boat),ms(m.glow),m.letterAt??-1,m.friends,m.met??-1,m.reef,m.shoreAt??-1,
                    m.nightbook,m.nestAt??-1,m.rituals,m.waveAt??-1,m.imprintAt??-1,m.picnic,m.lastVisit??-1];
            }catch{return null}
        })()";
        static readonly CultureInfo Inv = CultureInfo.InvariantCulture;

        // 0.5 stored eight values. Mail arrived in 0.6, friendship in 0.7, the reef in 0.8.
        // 0.9 added Kani's album and the dates of the first wave and footprints.
        // 1.0 adds the ten picnic stories and the last time the island was open.
        internal static long[] Parse(string raw, int expected=0)
        {
            if (string.IsNullOrEmpty(raw) || raw.Length > Capacity ||
                raw[0] != '[' || raw[raw.Length-1] != ']') return null;
            var fields = raw.Substring(1, raw.Length-2).Split(',');
            if (expected!=0 && fields.Length!=expected) return null;
            if (fields.Length != 8 && fields.Length != 12 && fields.Length != 14 &&
                fields.Length != 16 && fields.Length != 21 && fields.Length != Count) return null;
            var x = new long[Count];
            for (int j=8; j<12; j++) x[j]=-1;
            x[13]=x[15]=x[17]=x[19]=x[20]=x[22]=-1;
            for (int i=0; i<fields.Length; i++)
                {
                    // WebView2 can serialize a millisecond timestamp in scientific notation.
                    decimal n;
                    if(!decimal.TryParse(fields[i],NumberStyles.Float,Inv,out n) || n!=decimal.Truncate(n) ||
                       n < -1 || n > 4102444800000L) return null;
                    x[i]=(long)n;
                }
            if (x[0] < 946684800000L || x[0] > 4102444800000L || x[1]<0 || x[1]>28 ||
                x[2]<0 || x[2]>3155760000000L || x[3]<0 || x[3]>999999999L ||
                x[7]<0 || x[7]>x[3]) return null;
            foreach (int i in new[]{4,5,6,8,9,10}) if (x[i]<-1 || x[i]>x[2]) return null;
            if ((x[9]<0)!=(x[11]<0) || x[11]!=-1 && x[11]<946684800000L) return null;
            foreach (int i in new[]{12,14,16})
                if (x[i]<0 || x[i]>32767 || (x[i]==0)!=(x[i+1]==-1) ||
                    x[i+1]!=-1 && x[i+1]<946684800000L) return null;
            if (x[18]<0 || x[18]>31 || x[21]<0 || x[21]>1023 ||
                x[22]!=-1 && x[22]<946684800000L) return null;
            for (int i=0; i<2; i++)
                if (((x[18] & (1L<<i))==0)!=(x[19+i]==-1) ||
                    x[19+i]!=-1 && x[19+i]<946684800000L) return null;
            return x;
        }

        static string Pack(long[] x)
        {
            return "[" + string.Join(",", Array.ConvertAll(x, n=>n.ToString(Inv))) + "]";
        }
        internal static long[] Begin()
        {
            return new long[]{DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),new Random().Next(29),
                              0,0,-1,-1,-1,0,-1,-1,-1,-1,0,-1,0,-1,0,-1,0,-1,-1,0,-1};
        }
        internal static string Restore(long[] x, SaverSettings settings, bool preview)
        {
            return @"(()=>{
                if(window!==window.top||location.href!=='https://raeveoen.invalid/Raeveoen.html#saver')return;
                try{
                  const v=" + Pack(x) + @",at=x=>x<0?null:x/1000;
                  const now=Date.now(),date=n=>n>now+86400000?now:n;
                  window.islandSettings=" + settings.Script + @";
                  " + (preview ? "window.islandPreview=true;" : "") + @"
                  window.islandSeed=JSON.stringify({schema:10,birth:date(v[0]),offset:v[1],
                    seconds:at(v[2]),stories:v[3],boot:at(v[4]),crown:at(v[5]),castle:at(v[6]),builds:v[7],
                    shell:at(v[8]),boat:at(v[9]),glow:at(v[10]),letterAt:v[11]<0?null:date(v[11]),next:null,
                    friends:v[12],met:v[13]<0?null:date(v[13]),
                    reef:v[14],shoreAt:v[15]<0?null:date(v[15]),
                    nightbook:v[16],nestAt:v[17]<0?null:date(v[17]),rituals:v[18],
                    waveAt:v[19]<0?null:date(v[19]),imprintAt:v[20]<0?null:date(v[20]),
                    picnic:v[21],lastVisit:v[22]<0?null:date(v[22])});
                }catch{}
            })()";
        }
        internal static long[] Merge(long[] old, long[] fresh)
        {
            if(fresh==null)return old;
            if(old==null)return (long[])fresh.Clone();
            var x = (long[])old.Clone();
            x[0]=Math.Min(x[0],fresh[0]);
            foreach (int i in new[]{2,3,6,7,22}) x[i]=Math.Max(x[i],fresh[i]);
            foreach (int i in new[]{4,5,8,9,10,11,13,15,17,19,20}) if (x[i]<0 || (fresh[i]>=0 && fresh[i]<x[i])) x[i]=fresh[i];
            x[12] |= fresh[12];
            x[14] |= fresh[14];
            x[16] |= fresh[16];
            x[18] |= fresh[18];
            x[21] |= fresh[21];
            return x;
        }
        internal static long[] Load(string file, int expected=Count)
        {
            try
            {
                if (!File.Exists(file) || new FileInfo(file).Length>Capacity) return null;
                return Parse(File.ReadAllText(file),expected);
            }
            catch(Exception){return null;}
        }
        internal static long[] Resume(string folder)
        {
            var saved = Load(Path.Combine(folder,Name)) ??
                   Load(Path.Combine(folder,"oens-minder-09.txt"),21) ??
                   Load(Path.Combine(folder,"oens-minder-08.txt"),16) ??
                   Load(Path.Combine(folder,"oens-minder-07.txt"),14) ??
                   Load(Path.Combine(folder,"oens-minder-06.txt"),12) ??
                   Load(Path.Combine(folder,"oens-minder-05.txt"),8) ?? Begin();
            // The latest visit wins a merge. Correct a clock rollback *before*
            // merging so an old future date cannot keep winning every time.
            long now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            if (saved[22] > now + 86400000L) saved[22] = now;
            return saved;
        }
        internal static void Save(string file,long[] values)
        {
            if(values==null)return;
            try
            {
                string raw=Pack(values);
                if(Parse(raw,Count)==null)return;
                string tmp=file+".tmp";
                File.WriteAllText(tmp,raw);
                if(File.Exists(file)) File.Replace(tmp,file,null);
                else File.Move(tmp,file);
            }
            catch(Exception){} // The saver must also work in a read-only profile.
        }
    }

    sealed class Surface : Form
    {
        readonly IntPtr parent;
        readonly bool activate;
        readonly Panel viewport;
        CoreWebView2Controller controller;
        internal bool Loaded { get; private set; }
        internal bool Ready { get; private set; }
        internal CoreWebView2 Web { get { return controller.CoreWebView2; } }

        internal Surface(IntPtr owner, Rectangle bounds, bool primary)
        {
            parent = owner;
            activate = primary;
            Text = Program.Title;
            BackColor = Color.FromArgb(21, 49, 65);
            ShowInTaskbar = false;
            FormBorderStyle = FormBorderStyle.None;
            AutoScaleMode = AutoScaleMode.None;
            StartPosition = FormStartPosition.Manual;
            TopLevel = owner == IntPtr.Zero;
            if (TopLevel) TopMost = true;
            Bounds = bounds;
            // Mouse and keyboard belong to the saver, never to the page.
            viewport = new Panel { Dock = DockStyle.Fill, Enabled = false, TabStop = false };
            Controls.Add(viewport);
            viewport.SizeChanged += delegate {
                if (controller != null) controller.Bounds = viewport.ClientRectangle;
            };
        }

        protected override bool ShowWithoutActivation { get { return !activate; } }
        protected override CreateParams CreateParams
        {
            get
            {
                var cp = base.CreateParams;
                if (parent != IntPtr.Zero)
                {
                    cp.Parent = parent;
                    cp.Style |= 0x40000000; // WS_CHILD for the Windows preview rectangle
                }
                return cp;
            }
        }

        internal async Task LoadPage(CoreWebView2Environment env, byte[] html, Action fail, long[] memory=null,
                                     SaverSettings settings=null, bool settingsPreview=false)
        {
            var options = env.CreateCoreWebView2ControllerOptions();
            options.DefaultBackgroundColor = BackColor;
            options.IsInPrivateModeEnabled = true;
            options.AllowHostInputProcessing = true;
            var view = await env.CreateCoreWebView2ControllerAsync(viewport.Handle, options);
            if (IsDisposed || Disposing) { view.Close(); return; }
            controller = view;
            view.AllowExternalDrop = false;
            // The saver has no HTML controls or text. Match painting and preview
            // pixels to WinForms' physical client size even at fractional DPI.
            view.ShouldDetectMonitorScaleChanges = false;
            view.RasterizationScale = 1.0;
            view.Bounds = viewport.ClientRectangle;
            view.IsVisible = true;
            await Web.AddScriptToExecuteOnDocumentCreatedAsync(IslandRecord.Restore(memory ?? IslandRecord.Begin(),
                settings ?? new SaverSettings(), settingsPreview));
            if(IsDisposed || Disposing)return;
            LocalPage.Open(env, Web, html, ok => {
                Loaded = ok;
                if (!ok) { fail(); return; }
                WaitForFirstFrame(fail);
            });
        }

        // Navigation can succeed even if a script or image fails. Each surface
        // must report its first paint. The session timer stays independent of
        // the renderer so a stalled script cannot delay closing the saver.
        async void WaitForFirstFrame(Action fail)
        {
            try
            {
                while (Loaded && !IsDisposed && !Disposing)
                {
                    if (await Web.ExecuteScriptAsync("window.islandReady === true") == "true")
                    {
                        Ready = true;
                        return;
                    }
                    await Task.Delay(100);
                }
            }
            catch (Exception)
            {
                if (Loaded && !IsDisposed && !Disposing) fail();
            }
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing && controller != null)
            {
                var view = controller;
                controller = null;
                view.Close();
            }
            base.Dispose(disposing);
        }
    }

    sealed class Session : ApplicationContext, IMessageFilter
    {
        [StructLayout(LayoutKind.Sequential)]
        struct Rect { public int Left, Top, Right, Bottom; }
        [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr window, out Rect bounds);

        readonly IntPtr parent;
        readonly string profile;
        readonly byte[] html;
        readonly List<Surface> windows = new List<Surface>();
        readonly Timer timer = new Timer();
        readonly Stopwatch elapsed = new Stopwatch();
        Point origin;
        bool stopping, cursorHidden, checking;
        long nextCheck=400, nextWrite;
        bool dirty;
        long[] memory;
        string memoryFile;
        internal int Result { get; private set; }

        internal Session(IntPtr owner, byte[] page, string dataFolder)
        {
            parent = owner;
            html = page;
            profile = dataFolder;
        }

        internal static bool PreviewBounds(IntPtr parent, out Rectangle bounds)
        {
            Rect client;
            bool valid = GetClientRect(parent, out client);
            bounds = new Rectangle(0, 0, client.Right, client.Bottom);
            return valid && bounds.Width > 0 && bounds.Height > 0;
        }

        internal bool Begin()
        {
            if (parent == IntPtr.Zero)
            {
                foreach (var screen in Screen.AllScreens)
                    if (!screen.Primary) windows.Add(new Surface(parent, screen.Bounds, false));
                windows.Add(new Surface(parent, Screen.PrimaryScreen.Bounds, true));
                origin = Cursor.Position;
                Cursor.Hide();
                cursorHidden = true;
                Application.AddMessageFilter(this);
            }
            else
            {
                Rectangle bounds;
                if (!PreviewBounds(parent, out bounds)) throw new ArgumentException("HWND");
                windows.Add(new Surface(parent, bounds, false));
            }
            if (parent == IntPtr.Zero)
                windows[windows.Count - 1].Deactivate += delegate { Stop(0); };
            foreach (Surface window in windows)
            {
                window.FormClosed += delegate { Stop(0); };
                window.Show();
                if (stopping) return false;
            }
            elapsed.Start();
            timer.Interval = parent == IntPtr.Zero ? 50 : 200;
            timer.Tick += Tick;
            timer.Start();
            windows[0].BeginInvoke((Action)Initialize);
            return true;
        }

        async void Initialize()
        {
            try
            {
                var env = await LocalPage.Create(profile);
                if (stopping) return;
                var folder=Path.GetDirectoryName(profile);
                var settings = SaverSettings.Load(folder);
                if(parent==IntPtr.Zero){
                    memoryFile=Path.Combine(folder,IslandRecord.Name);
                    memory=IslandRecord.Resume(folder);
                }
                var tasks = new List<Task>();
                foreach (var window in windows)
                    tasks.Add(window.LoadPage(env, html, () => Stop(5), memory, settings));
                await Task.WhenAll(tasks);
            }
            catch (Exception) { Stop(4); }
        }

        internal static bool Moved(Point start, Point now)
        {
            return Math.Abs(now.X - start.X) > 6 || Math.Abs(now.Y - start.Y) > 6;
        }

        internal static bool IsInput(int message)
        {
            switch (message)
            {
                case 0x100: case 0x104: // key, system key
                case 0x201: case 0x204: case 0x207: case 0x20B: // mouse buttons
                case 0x20A: case 0x20E: // wheel
                case 0x240: case 0x246: // touch, pointer down
                    return true;
                default: return false;
            }
        }

        public bool PreFilterMessage(ref Message msg)
        {
            if (!IsInput(msg.Msg) && !(msg.Msg == 0x200 && Moved(origin, Cursor.Position)))
                return false;
            Stop(0);
            return true;
        }

        async void Checkpoint()
        {
            checking=true;
            try{
                foreach(var window in windows){
                    if(stopping || !window.Loaded || window.IsDisposed)continue;
                    var web=window.Web;
                    if(web.Source!=LocalPage.Url)continue;
                    var value=await web.ExecuteScriptAsync(IslandRecord.Read);
                    if(stopping)return;
                    var fresh=IslandRecord.Parse(value,IslandRecord.Count);
                    if(fresh==null)continue;
                    var merged=IslandRecord.Merge(memory,fresh);
                    for(int i=0;i<merged.Length;i++)
                        if(memory==null || memory[i]!=merged[i]){
                            dirty=true;
                            if(i!=2 && i!=22)nextWrite=0; // A new keepsake should reach disk right away.
                        }
                    memory=merged;
                }
                if(!stopping && dirty && elapsed.ElapsedMilliseconds>=nextWrite)FlushMemory();
            }catch(Exception){}
            finally{checking=false;}
        }

        void FlushMemory()
        {
            if(!dirty || memoryFile==null || parent!=IntPtr.Zero)return;
            IslandRecord.Save(memoryFile,memory);
            dirty=false;
            nextWrite=elapsed.ElapsedMilliseconds+12000;
        }

        void Tick(object sender, EventArgs e)
        {
            if (parent != IntPtr.Zero)
            {
                Rectangle bounds;
                if (!PreviewBounds(parent, out bounds)) { Stop(0); return; }
                if (windows[0].Bounds != bounds) windows[0].Bounds = bounds;
            }
            else if (Moved(origin, Cursor.Position)) { Stop(0); return; }
            if(parent==IntPtr.Zero && memoryFile!=null && !checking && !stopping && elapsed.ElapsedMilliseconds>=nextCheck){
                nextCheck=elapsed.ElapsedMilliseconds+700;
                Checkpoint();
            }
            if (elapsed.ElapsedMilliseconds > 20000 && windows.Exists(w => !w.Ready)) Stop(5);
        }

        internal void Stop(int result)
        {
            if (stopping) return;
            stopping = true;
            Result = result;
            timer.Stop();
            ExitThread();
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                stopping = true;
                timer.Dispose();
                if (cursorHidden)
                {
                    Application.RemoveMessageFilter(this);
                    Cursor.Show();
                    cursorHidden = false;
                }
                foreach (var window in windows) window.Dispose();
                // Never wait on a browser process when a key or mouse click stops us.
                // Write the most recent checked values once the windows are closed.
                FlushMemory();
            }
            base.Dispose(disposing);
        }
    }
}
