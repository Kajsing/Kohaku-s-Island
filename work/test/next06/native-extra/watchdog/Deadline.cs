using System;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;

static class Deadline {
 [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr hwnd);
 [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
 [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr hwnd,uint command);
 static readonly string Root=AppDomain.CurrentDomain.BaseDirectory;
 static readonly string Run=Path.Combine(Root,DateTime.UtcNow.ToString("yyyyMMdd-HHmmssfff"));
 static Form Hidden(){
  var a=new Form{ShowInTaskbar=false,StartPosition=FormStartPosition.Manual,FormBorderStyle=FormBorderStyle.None};
  a.SetBounds(-29000,-29000,320,180);
  if(a.Handle==IntPtr.Zero || IsWindowVisible(a.Handle))throw new Exception("Test parent not hidden");
  return a;
 }
 static async Task Test(string name,bool broken,int closeAt,int expectedExit){
  var dir=Path.Combine(Run,name);Directory.CreateDirectory(dir);
  foreach(var file in new[]{"Raeveoen.scr","WebView2Loader.dll","Microsoft.Web.WebView2.Core.dll"})
   File.Copy(Path.Combine(Root,"dist",file),Path.Combine(dir,file));
  if(broken)File.WriteAllText(Path.Combine(dir,"Raeveoen.html"),"<!doctype html><canvas id=stage></canvas><script>window.islandReady='true'</script>");
  else File.Copy(Path.Combine(Root,"dist","Raeveoen.html"),Path.Combine(dir,"Raeveoen.html"));
  using(var owner=Hidden()){
   var handle=owner.Handle;
   var start=new ProcessStartInfo(Path.Combine(dir,"Raeveoen.scr"),"/p "+handle.ToInt64()){
     UseShellExecute=false,CreateNoWindow=true,WindowStyle=ProcessWindowStyle.Hidden,WorkingDirectory=dir};
   start.EnvironmentVariables["WEBVIEW2_USER_DATA_FOLDER"]=Path.Combine(dir,"temp-profile");
   var watch=Stopwatch.StartNew();
   using(var child=Process.Start(start)){
    try {
     while(!child.HasExited && GetWindow(handle,5)==IntPtr.Zero && watch.ElapsedMilliseconds<5000)await Task.Delay(20);
     var hwnd=GetWindow(handle,5);
     if(hwnd==IntPtr.Zero || GetParent(hwnd)!=handle || IsWindowVisible(hwnd))throw new Exception(name+" missing hidden child");
     while(!child.HasExited && GetWindow(GetWindow(hwnd,5),5)==IntPtr.Zero && watch.ElapsedMilliseconds<7000)await Task.Delay(20);
     if(child.HasExited || GetWindow(GetWindow(hwnd,5),5)==IntPtr.Zero)throw new Exception(name+" missing native WebView");
     Console.WriteLine("{0}: native hidden preview active at {1} ms",name,watch.ElapsedMilliseconds);
     if(closeAt>0){
       while(!child.HasExited && watch.ElapsedMilliseconds<closeAt)await Task.Delay(40);
       if(child.HasExited)throw new Exception(name+" exited before close");
       owner.Close();
     }
     while(!child.HasExited && watch.ElapsedMilliseconds<(closeAt>0?closeAt+2500:26000))await Task.Delay(20);
     if(!child.HasExited)throw new Exception(name+" did not close");
     long elapsed=watch.ElapsedMilliseconds;
     Console.WriteLine("{0}: exited at {1} ms with result {2}",name,elapsed,child.ExitCode);
     if(child.ExitCode!=expectedExit || expectedExit==5 && elapsed<20000)throw new Exception(name+" unexpected result");
    } finally { if(!owner.IsDisposed)owner.Close(); }
   }
  }
 }
 [STAThread] static int Main(){
   Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException);
   Application.EnableVisualStyles();
   int code=1;
   using(var driver=Hidden()){
     driver.BeginInvoke((Action)(async delegate{
      try{
       await Task.WhenAll(Test("never-ready",true,0,5),Test("real-page",false,21700,0),Test("close-while-waiting",true,1250,0));
       Console.WriteLine("All hidden /p deadline checks passed");code=0;
      }catch(Exception e){Console.Error.WriteLine(e);}
      finally{Application.ExitThread();}
     }));
     Application.Run();
   }
   return code;
 }
}
