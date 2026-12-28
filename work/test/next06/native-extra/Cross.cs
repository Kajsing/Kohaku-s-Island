using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;

namespace Raeveoen {
 static class Cross {
  [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr hwnd);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
  [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr hwnd, uint command);
  static readonly string Root=AppDomain.CurrentDomain.BaseDirectory;
  static readonly string Out=Path.Combine(Root,DateTime.UtcNow.ToString("yyyyMMdd-HHmmssfff"));
  static readonly string Profile=Path.Combine(Out,"TestProfile");
  static readonly string Release=Path.Combine(Root,"HiddenPreview.scr");
  static readonly byte[] Html=File.ReadAllBytes(Path.Combine(Root,"Raeveoen.html"));
  static readonly Stopwatch Watch=Stopwatch.StartNew();
  static void Log(string text){Console.WriteLine("{0,7:0.000} {1}",Watch.Elapsed.TotalSeconds,text);}
  static async Task Wait(Func<bool> done){
    for(int i=0;i<200;i++){if(done())return;await Task.Delay(50);}
    throw new Exception("Timeout");
  }
  static async Task Run(Form owner){
   Directory.CreateDirectory(Out);
   Environment.SetEnvironmentVariable("WEBVIEW2_USER_DATA_FOLDER",Profile);
   Log("HTML bytes "+Html.Length+" temp folder "+Out);
   var env=await LocalPage.Create(Profile);
   if(!String.Equals(Path.GetFullPath(env.UserDataFolder).TrimEnd('\\'),Path.GetFullPath(Profile).TrimEnd('\\'),StringComparison.OrdinalIgnoreCase))throw new Exception("Unexpected profile");
   Log("Runtime "+env.BrowserVersionString);
   using(var parent=new Form()){
    parent.ShowInTaskbar=false;parent.StartPosition=FormStartPosition.Manual;
    parent.FormBorderStyle=FormBorderStyle.None;parent.SetBounds(-29000,-29000,320,180);
    IntPtr hwnd=parent.Handle;
    if(hwnd==IntPtr.Zero || IsWindowVisible(hwnd))throw new Exception("Owner must be hidden");
    var psi=new ProcessStartInfo(Release,"/p "+hwnd.ToInt64());
    psi.UseShellExecute=false;
    psi.WindowStyle=ProcessWindowStyle.Hidden;
    psi.CreateNoWindow=true;
    psi.WorkingDirectory=Root;
    psi.EnvironmentVariables["WEBVIEW2_USER_DATA_FOLDER"]=Profile;
    using(var peer=Process.Start(psi)){
     try{
       await Wait(()=>peer.HasExited || GetWindow(hwnd,5)!=IntPtr.Zero);
       var view=GetWindow(hwnd,5);
       if(peer.HasExited || view==IntPtr.Zero || GetParent(view)!=hwnd || IsWindowVisible(view)) throw new Exception("Hidden preview child must exist");
       await Wait(()=>peer.HasExited || GetWindow(GetWindow(view,5),5)!=IntPtr.Zero);
       if(peer.HasExited)throw new Exception("Preview stopped");
       Log("Isolated /p live under hidden parent, no full saver session");
       await Task.Delay(9500);
       using(var test=new Surface(owner.Handle,new Rectangle(0,0,320,180),false)){
        test.Show();
        if(GetParent(test.Handle)!=owner.Handle || IsWindowVisible(test.Handle))throw new Exception("Test child must be hidden");
        bool failed=false;
        await test.LoadPage(env,Html,()=>failed=true);
        await Wait(()=>failed||test.Loaded);
        if(failed)throw new Exception("Load failed");
        for(int i=0;i<200 && await test.Web.ExecuteScriptAsync("window.islandReady===true")!="true";i++)await Task.Delay(50);
        Log("New hidden observer initial Read: "+await test.Web.ExecuteScriptAsync(IslandRecord.Read));
        Log("New hidden observer first visible chapter: "+await test.Web.ExecuteScriptAsync("document.querySelector('#chapter').textContent"));
        Log("Different process active: "+(!peer.HasExited));
       }
     }
     finally{
       parent.Close();
     }
     await Wait(()=>peer.HasExited);
     Log("Hidden preview exited naturally: "+peer.ExitCode);
    }
   }
  }
  [STAThread] static int Main(){
   Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException);
   Application.EnableVisualStyles();
   int result=1;
   using(var owner=new Form()){
    owner.ShowInTaskbar=false;owner.StartPosition=FormStartPosition.Manual;
    owner.FormBorderStyle=FormBorderStyle.None;owner.SetBounds(-29000,-29000,320,180);
    IntPtr ignored=owner.Handle;
    owner.BeginInvoke((Action)(async delegate{
      try{await Run(owner);result=0;}catch(Exception e){Console.Error.WriteLine(e);}
      finally{Application.ExitThread();}
    }));
    Application.Run();
   }
   return result;
  }
 }
}
