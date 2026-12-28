// Hidden child-only WebView2 test. No calls to Program.Main or Session.Begin/Tick/Stop.
// Native host code untouched. Ordered viewer uses a test host with the #saver suffix omitted.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
namespace Raeveoen {
 static class Watch {
  [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr hwnd);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
  static readonly string Root=AppDomain.CurrentDomain.BaseDirectory, Folder=Environment.CurrentDirectory;
  static readonly string Profile=Path.Combine(Folder,"TestProfile"), FileName=Path.Combine(Folder,IslandRecord.Name);
  static readonly Stopwatch Wall=new Stopwatch();
  static bool ordered, failed;
  static int width,height;
  static byte[] html;
  const BindingFlags Flags = BindingFlags.Instance|BindingFlags.NonPublic;
  static FieldInfo Field(string key){return typeof(Session).GetField(key,Flags);}
  static readonly MethodInfo Check=typeof(Session).GetMethod("Checkpoint",Flags);
  static void Log(string message){File.AppendAllText(Path.Combine(Folder,"run.log"), DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss.fff'Z'")+" "+message+Environment.NewLine);}
  static void Require(bool good,string why){if(!good)throw new Exception(why);}
  static string Dump(long[] row){return row==null?"null":"["+String.Join(",",row)+"]";}
  static void Invisible(Form owner,Surface s){
   Require(!IsWindowVisible(owner.Handle) && !s.TopLevel && !s.IsDisposed &&
    !IsWindowVisible(s.Handle) && GetParent(s.Handle)==owner.Handle,"Unexpected window visibility or parent");
  }
  static async Task<T> Bounded<T>(Task<T> operation,int ms=10000){
   if(await Task.WhenAny(operation,Task.Delay(ms))!=operation)throw new TimeoutException("Timed out waiting for WebView2");
   return await operation;
  }
  static async Task<Surface> Open(Session host,CoreWebView2Environment env,Form owner,long[] seed){
   var windows=(List<Surface>)Field("windows").GetValue(host);
   if(!ordered){Field("memory").SetValue(host,seed);Field("memoryFile").SetValue(host,FileName);}
   Require(!IsWindowVisible(owner.Handle) && owner.Handle!=IntPtr.Zero,"Owner is not hidden");
   var s=new Surface(owner.Handle,new Rectangle(0,0,width,height),false);
   windows.Add(s);s.Show();Invisible(owner,s);
   var timer=Stopwatch.StartNew();
   var load=s.LoadPage(env,html,()=>failed=true,seed);
   if(await Task.WhenAny(load,Task.Delay(20000))!=load)throw new TimeoutException("Navigation timeout");
   await load;
   while(!failed && !s.Ready && timer.ElapsedMilliseconds<20000)await Task.Delay(50);
   Invisible(owner,s);
   Require(!failed && s.Ready && s.Loaded && s.Web.Source==LocalPage.Url &&
     s.Web.IsMuted && s.Web.Profile.IsInPrivateModeEnabled,"Private view is not ready");
   string view=await Bounded(s.Web.ExecuteScriptAsync("!document.hidden && innerWidth==="+width+" && innerHeight==="+height+" && (location.hash==='#saver')==="+(ordered?"false":"true")));
   Require(view=="true","Unexpected viewport or inactive renderer "+s.Size);
   string info=await Bounded(s.Web.ExecuteScriptAsync(@"(()=>{
    const c=document.querySelector('#stage');
    return [location.href,innerWidth,innerHeight,c.width,c.height,c.classList.contains('pano'),reel.length,reel.slice(60).map(x=>[x.name,x.seconds])];
   })()"));
   Log("READY web_pid="+s.Web.BrowserProcessId+" elapsed_ms="+timer.ElapsedMilliseconds+" private=true muted=true hiddenParent=true "+info);
   ((Stopwatch)Field("elapsed").GetValue(host)).Start();
   return s;
  }
  static async Task<long[]> Checkpoint(Session host){
   Require(!failed,"WebView2 reported a failure");
   var timer=Stopwatch.StartNew();
   Check.Invoke(host,null);
   while((bool)Field("checking").GetValue(host)){
    if(timer.ElapsedMilliseconds>10000)throw new TimeoutException("Checkpoint stalled");
    await Task.Delay(15);
   }
   var state=(long[])Field("memory").GetValue(host);
   Require(state!=null && IslandRecord.Parse(Dump(state),16)!=null,"Invalid native record");
   return state;
  }
  const string PixelSample=@"(()=>{
    if(document.hidden||window.islandReady!==true)return null;
    const c=document.createElement('canvas');c.width=64;c.height=24;
    c.getContext('2d').drawImage(document.querySelector('#stage'),0,0,64,24);
    return c.toDataURL();
  })()";
  // Browser persistence checkpoints are updated every ~8 seconds and on story completion.
  const string ViewerRead=@"(()=>{
    const m=IslandLife.decode(localStorage.getItem(IslandLife.key));
    if(!m||m.schema!==8)return null;
    const ms=x=>x==null?-1:Math.round(x*1000);
    return [m.birth,m.offset,ms(m.seconds),m.stories,ms(m.boot),ms(m.crown),ms(m.castle),m.builds,ms(m.shell),ms(m.boat),ms(m.glow),m.letterAt??-1,m.friends,m.met??-1,m.reef,m.shoreAt??-1];
  })()";
  const string Scene=@"(()=>{
    const title=document.querySelector('#chapter').textContent;
    return [reel.findIndex(x=>x.name===title)+1,title];
  })()";
  static async Task Run(Form owner){
   Environment.SetEnvironmentVariable("WEBVIEW2_USER_DATA_FOLDER",Profile);
   html=File.ReadAllBytes(Path.Combine(Root,"Raeveoen.html"));
   var env=await Bounded(LocalPage.Create(Profile),20000);
   Require(String.Equals(Path.GetFullPath(env.UserDataFolder).TrimEnd('\\'),Path.GetFullPath(Profile).TrimEnd('\\'),StringComparison.OrdinalIgnoreCase),"Wrong profile");
   Log("START WebView2="+env.BrowserVersionString+" bytes="+html.Length+" pid="+Process.GetCurrentProcess().Id+" ordered="+ordered);
   var seed=IslandRecord.Begin();long[] state=null;
   string priorFrame=null,priorScene=null;
   long report=0,lastAdvance=0;
   int count=0,samples=0,advances=0;
   using(var host=new Session(IntPtr.Zero,html,Profile)){
    var s=await Open(host,env,owner,seed);
    Wall.Start();
    while(true){
     long at=Wall.ElapsedMilliseconds;
     if(File.Exists(Path.Combine(Root,"stop.txt"))||File.Exists(Path.Combine(Folder,"stop.txt"))) throw new Exception("Stop requested");
     Invisible(owner,s);
     var prior=state;
     state=ordered?IslandRecord.Parse(await Bounded(s.Web.ExecuteScriptAsync(ViewerRead)),16):await Checkpoint(host);
     Require(state!=null && !failed,"Bad checkpoint or renderer failed");
     count++;
     if(!ordered){
      var disk=IslandRecord.Load(FileName);
      if(count>1)Require(disk!=null && disk[2]<=state[2] && state[2]-disk[2]<15000,"Native file missing or stale");
     }
     if(prior!=null)Require(Dump(IslandRecord.Merge(prior,state))==Dump(state),"Regressed record");
     if(prior==null || state[2]>prior[2]){lastAdvance=at;advances++;}
     Require(at-lastAdvance<22000,"No clock progress for 22 seconds");
     string scene=await Bounded(s.Web.ExecuteScriptAsync(Scene));
     bool done=at>=500000 && (!ordered||state[14]==32767) || at>=645000;
     bool change=prior==null || scene!=priorScene || prior[3]!=state[3] || prior[12]!=state[12]||prior[14]!=state[14];
     if(change || done || at>=report){
      Log("wall_ms="+at+" n="+count+" scene="+scene+" state="+Dump(state));
     }
     if(at>=report){
      string frame=await Bounded(s.Web.ExecuteScriptAsync(PixelSample));
      Require(frame!=null && frame.Length>100 && frame!=priorFrame,"Canvas stalled or unavailable");
      priorFrame=frame;samples++;report=at+5000;
     }
     priorScene=scene;
     if(done)break;
     await Task.Delay((int)Math.Max(1,at+700-Wall.ElapsedMilliseconds));
    }
    Wall.Stop();
   }
   Log("CLOSED wall_ms="+Wall.ElapsedMilliseconds+" polls="+count+" clock_advances="+advances+" canvas_samples="+samples+" active_ms="+state[2]+" stories="+state[3]+" reef="+state[14]);
   if(!ordered){
    var saved=IslandRecord.Load(FileName);
    Require(saved!=null && Dump(saved)==Dump(state),"Final flush mismatch");
    using(var again=new Session(IntPtr.Zero,html,Profile)){
     var s=await Open(again,env,owner,saved);
     var restored=IslandRecord.Parse(await Bounded(s.Web.ExecuteScriptAsync(IslandRecord.Read)),16);
     Require(restored!=null,"Missing restored record");
     for(int i=0;i<16;i++)Require(i==2?restored[i]>=saved[i]:restored[i]==saved[i],"Reopen mismatch at field "+i);
     Log("REOPEN state="+Dump(restored)+" all 16 fields preserved");
    }
   }else Require(state[14]==32767 && state[3]>=15,"Not all 15 completed within time");
   Require(!failed,"WebView failed");
   Log("PASS");
  }
  [STAThread] static int Main(string[] args){
   if(args.Length!=2 || (args[0]!="ordered"&&args[0]!="native") || (args[1]!="16"&&args[1]!="32") ||
     !String.Equals(Path.GetDirectoryName(Folder),Root.TrimEnd('\\'),StringComparison.OrdinalIgnoreCase) ||
     !Path.GetFileName(Folder).StartsWith("run-",StringComparison.Ordinal) || File.Exists(FileName)||Directory.Exists(Profile))return 2;
   ordered=args[0]=="ordered";width=ordered?1280:960;height=width*9/int.Parse(args[1]);
   Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException);
   Application.EnableVisualStyles();
   int code=1;
   using(var owner=new Form()){
    owner.ShowInTaskbar=false;owner.StartPosition=FormStartPosition.Manual;
    owner.FormBorderStyle=FormBorderStyle.None;owner.SetBounds(-29000,-29000,width,height);
    IntPtr ignored=owner.Handle;
    owner.BeginInvoke((Action)(async delegate{
     try{await Run(owner);code=0;}
     catch(Exception error){Log("FAIL "+error);}
     finally{Application.ExitThread();}
    }));
    Application.Run();
   }
   return code;
  }
 }
}
