using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using System.Threading.Tasks;
using Microsoft.Web.WebView2.Core;

namespace Raeveoen {
 static partial class Probe {
 [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr hwnd);
 [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
 static readonly string Root=AppDomain.CurrentDomain.BaseDirectory;
 static readonly string Out=Path.Combine(Root,DateTime.UtcNow.ToString("yyyyMMdd-HHmmssfff"));
 static readonly string Profile=Path.Combine(Out,"TestProfile");
 static readonly long[] Sample=IslandRecord.Parse("[1730123456789,4,125000,3,20000,64000,120000,1,-1,-1,-1,-1]");
#if NEW
 static readonly byte[] Html=File.ReadAllBytes(Path.Combine(Root,"..","..","..","night06","host","dist","Raeveoen.html"));
#else
 static readonly byte[] Html=File.ReadAllBytes(Path.Combine(Root,"..","..","..","night06","candidate","Raeveoen.html"));
#endif
 static readonly Stopwatch Watch=Stopwatch.StartNew();
 static void Log(string text){Console.WriteLine("{0,7:0.000} {1}",Watch.Elapsed.TotalSeconds,text);}
 static string Dump(long[] row){return row==null?"null":"["+String.Join(",",row)+"]";}
 static async Task<Surface> Hidden(CoreWebView2Environment env,Form owner,long[] memory,int x){
  if(IsWindowVisible(owner.Handle))throw new Exception("Test owner must be hidden");
  var s=new Surface(owner.Handle,new Rectangle(x,0,320,180),false);
  s.Show();bool failed=false;
  if(GetParent(s.Handle)!=owner.Handle || IsWindowVisible(s.Handle))throw new Exception("Surface must be hidden");
  await s.LoadPage(env,Html,()=>failed=true,memory);
  for(int i=0;i<200;i++){
   if(failed)throw new Exception("Load failed");
   if(s.Loaded && await s.Web.ExecuteScriptAsync("window.islandReady===true")=="true"){
     if(!s.Web.Profile.IsInPrivateModeEnabled || s.Web.Source!=LocalPage.Url)throw new Exception("not a private saver");
     Log("Ready "+await s.Web.ExecuteScriptAsync("({visible:document.visibilityState,story:document.querySelector('#chapter').textContent,duration:reel.find(s=>s.name===document.querySelector('#chapter').textContent)?.seconds})"));
     return s;
   }
   await Task.Delay(50);
  }
  throw new Exception("Load timeout");
 }
 static async Task<long[]> Read(Surface s){return IslandRecord.Parse(await s.Web.ExecuteScriptAsync(IslandRecord.Read));}
 const BindingFlags Flags = BindingFlags.Instance|BindingFlags.NonPublic;
 static FieldInfo Field(string key){return typeof(Session).GetField(key,Flags);}
 // No Begin, Stop, input forwarding or screen enumeration. Invoke only this host's checkpoint.
 static async Task<long[]> Checkpoint(Surface s,long[] initial,string name){
  string file=Path.Combine(Out,name+".txt");
  using(var host = new Session(GetParent(s.Handle),Html,Profile)){
   var views=(List<Surface>)Field("windows").GetValue(host);views.Add(s);
   Field("memory").SetValue(host,initial);Field("memoryFile").SetValue(host,file);
   typeof(Session).GetMethod("Checkpoint",Flags).Invoke(host,null);
   for(int i=0;i<200 && (bool)Field("checking").GetValue(host);i++)await Task.Delay(10);
   views.Clear();
   return IslandRecord.Load(file);
  }
 }
 static async Task Run(Form owner){
   Directory.CreateDirectory(Out);
   Environment.SetEnvironmentVariable("WEBVIEW2_USER_DATA_FOLDER",Profile);
   Log("HTML bytes "+Html.Length+" temp folder "+Out);
   var env=await LocalPage.Create(Profile);
   var env2=env;
   Log("Runtime "+env.BrowserVersionString);
   using(var preview=await Hidden(env,owner,null,0)){
    Log("Preview initial "+Dump(await Read(preview)));
    await Task.Delay(9000);
    Log("Preview after 9 s "+Dump(await Read(preview)));
    using(var saver=await Hidden(env2,owner,null,320)){
      var first=await Checkpoint(saver,null,"shared");
      Log("First checkpoint for a different view after preview "+Dump(first));
      for(int i=0;i<15;i++){
       await Task.Delay(1200);
       Log("Preview chapter "+await preview.Web.ExecuteScriptAsync("document.querySelector('#chapter').textContent")+" other chapter "+await saver.Web.ExecuteScriptAsync("document.querySelector('#chapter').textContent")+" checkpoint "+Dump(await Checkpoint(saver,first,"shared")));
      }
    }
   }
   long[] cur=Sample;
   for(int n=0;n<2;n++){
    using(var view=await Hidden(env,owner,cur,0)){
     var local=Stopwatch.StartNew();
     foreach(int ms in new[]{1250,3750,6250}){
      await Task.Delay(Math.Max(0,ms-(int)local.ElapsedMilliseconds));
      cur=await Checkpoint(view,cur,"repeated");
      Log("Short visit "+n+" checkpoint @"+ms+" ms "+Dump(cur));
     }
     await Task.Delay(440);
    }
   }
   long[] future=IslandRecord.Parse("[1730123456789,4,125000,3,20000,64000,120000,1,23000,40000,81000,2051222400000]");
   for(int i=0;i<2;i++){
    using(var view=await Hidden(env,owner,future,0)){
     Log("Future letter initial "+Dump(future)+" read "+Dump(await Read(view)));
     future=await Checkpoint(view,future,"clockback");
     Log("Future letter after checkpoint "+Dump(future));
    }
   }
   using(var left=await Hidden(env,owner,Sample,0))
   using(var right=await Hidden(env2,owner,Sample,320)){
    Log("Pair initial "+Dump(await Read(left))+" / "+Dump(await Read(right)));
    Log("New Strandpost from left "+await left.Web.ExecuteScriptAsync("(()=>{const b=IslandLife.read(localStorage);IslandLife.complete(b,39);IslandLife.complete(b,41);IslandLife.complete(b,44);return IslandLife.persist(localStorage,b)})()"));
    await Task.Delay(100);
    Log("Pair after first discovery "+Dump(await Read(left))+" / "+Dump(await Read(right)));
    using(var stale=await Hidden(env2,owner,Sample,640)){
      Log("Pair after simultaneous reopen using older checkpoint "+Dump(await Read(left))+" / "+Dump(await Read(right)));
      Log("Checkpoint after simultaneous reopen "+Dump(await Checkpoint(left,Sample,"reopen")));
    }
   }
   Log("Done");
 }
 [STAThread] static int Main(){
   Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException);
   Application.EnableVisualStyles();
   int result=1;
   using(var owner=new Form()){
    owner.ShowInTaskbar=false;owner.StartPosition=FormStartPosition.Manual;
    owner.FormBorderStyle=FormBorderStyle.None;owner.SetBounds(-29000,-29000,960,180);
    IntPtr ignored=owner.Handle;
    owner.BeginInvoke((Action)(async delegate{
#if LIVE
      try{await LiveStory(owner);result=0;}catch(Exception e){Console.Error.WriteLine(e);}
#elif NEW
      try{await TestRevised(owner);result=0;}catch(Exception e){Console.Error.WriteLine(e);}
#else
      try{await Run(owner);result=0;}catch(Exception e){Console.Error.WriteLine(e);}
#endif
      finally{Application.ExitThread();}
    }));
    Application.Run();
   }
   return result;
 }
 }
}
