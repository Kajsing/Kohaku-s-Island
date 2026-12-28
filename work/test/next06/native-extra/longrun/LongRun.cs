// Isolated test entry point, compiled together with the unmodified Windows host.
// Never calls Session.Begin, Tick or Stop. No full-screen window or input hooks.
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

namespace Raeveoen {
 static class LongRun {
  [DllImport("user32.dll")] static extern IntPtr GetParent(IntPtr hwnd);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
  static readonly string Root=AppDomain.CurrentDomain.BaseDirectory;
  static readonly string Folder=Environment.CurrentDirectory;
  static readonly string Profile=Path.Combine(Folder,"TestProfile");
  static readonly string MemoryFile=Path.Combine(Folder,"oens-minder-06.txt");
  static readonly Stopwatch Wall=new Stopwatch();
  static byte[] html;
  static bool failed;
  static int checkpoints;
  static void Log(string message){
   File.AppendAllText(Path.Combine(Folder,"run.log"), DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss.fff'Z'")+" "+message+Environment.NewLine);
  }
  static void Require(bool good,string reason){if(!good)throw new Exception(reason);}
  static string Dump(long[] row){return row==null?"null":"["+String.Join(",",row)+"]";}
  static bool StopRequested(){return File.Exists(Path.Combine(Root,"stop.txt")) || File.Exists(Path.Combine(Folder,"stop.txt"));}
  static void VerifyOwner(Form owner,Surface s){
   Require(!IsWindowVisible(owner.Handle) && !s.TopLevel && !s.IsDisposed &&
     !IsWindowVisible(s.Handle) && GetParent(s.Handle)==owner.Handle,"Expected a child of a hidden owner");
  }
  static async Task<T> Bounded<T>(Task<T> operation,int ms=10000){
   if(await Task.WhenAny(operation,Task.Delay(ms))!=operation)throw new TimeoutException("Timed out waiting for WebView2");
   return await operation;
  }
  const BindingFlags Flags = BindingFlags.Instance|BindingFlags.NonPublic;
  static FieldInfo Field(string key){return typeof(Session).GetField(key,Flags);}
  static readonly MethodInfo Check=typeof(Session).GetMethod("Checkpoint",Flags);
  // Use the real host merge, write cadence and final flush. Only the timer and
  // child-window creation differ from a top-level session.
  static async Task<Surface[]> Open(Session session,CoreWebView2Environment env,Form owner,long[] seed){
   var windows=(List<Surface>)Field("windows").GetValue(session);
   Field("memory").SetValue(session,seed);
   Field("memoryFile").SetValue(session,MemoryFile);
   var work=new List<Task>();
   foreach(var area in new[]{new Rectangle(0,0,1280,720),new Rectangle(1280,0,960,270)}){
    Require(!IsWindowVisible(owner.Handle) && owner.Handle!=IntPtr.Zero,"Owner is not hidden");
    var child=new Surface(owner.Handle,area,false);
    windows.Add(child);child.Show();VerifyOwner(owner,child);
    work.Add(child.LoadPage(env,html,()=>failed=true,seed));
   }
   var timer=Stopwatch.StartNew();
   var load=Task.WhenAll(work);
   if(await Task.WhenAny(load,Task.Delay(20000))!=load)throw new TimeoutException("Navigation timeout");
   await load;
   while(!failed && windows.Exists(w=>!w.Ready) && timer.ElapsedMilliseconds<20000)await Task.Delay(50);
   foreach(var s in windows){
    VerifyOwner(owner,s);
    Require(!failed && s.Ready && s.Loaded && s.Web.Source==LocalPage.Url &&
     s.Web.IsMuted && s.Web.Profile.IsInPrivateModeEnabled,"Private saver is not ready");
    string view=await Bounded(s.Web.ExecuteScriptAsync("!document.hidden && innerWidth==="+s.Width+" && innerHeight==="+s.Height));
    Require(view=="true","Unexpected viewport or inactive renderer "+s.Size);
   }
   ((Stopwatch)Field("elapsed").GetValue(session)).Start();
   return windows.ToArray();
  }
  static async Task<long[]> Checkpoint(Session session){
   Require(!failed,"WebView2 reported a failure");
   var timer=Stopwatch.StartNew();
   Check.Invoke(session,null);
   while((bool)Field("checking").GetValue(session)){
    if(timer.ElapsedMilliseconds>10000)throw new TimeoutException("Checkpoint stalled");
    await Task.Delay(15);
   }
   checkpoints++;
   var state=(long[])Field("memory").GetValue(session);
   Require(state!=null && state.Length==12 && IslandRecord.Parse(Dump(state))!=null,"Invalid merged record");
   return state;
  }
  // Compare small canvas samples in memory. No screenshots or captured pixels
  // go to the log. The page clock, randomness and animation remain untouched.
  const string PixelSample=@"(()=>{
    if(document.hidden||window.islandReady!==true)return null;
    const c=document.createElement('canvas');c.width=48;c.height=27;
    c.getContext('2d').drawImage(document.querySelector('#stage'),0,0,48,27);
    return c.toDataURL();
  })()";
  sealed class Sample {
   internal long[] Data;
   internal string Pixels;
   internal long At;
  }
  static async Task<Sample> Read(Form owner,Surface s,Sample prior){
   VerifyOwner(owner,s);
   var record=IslandRecord.Parse(await Bounded(s.Web.ExecuteScriptAsync(IslandRecord.Read)));
   var pixels=await Bounded(s.Web.ExecuteScriptAsync(PixelSample));
   Require(!failed && record!=null && record.Length==12 && pixels!=null && pixels.Length>100,"Missing record or pixels "+s.Size);
   var result=new Sample{Data=record,Pixels=pixels,At=Wall.ElapsedMilliseconds};
   if(prior!=null && result.At-prior.At>450){
    Require(record[2]>prior.Data[2] && pixels!=prior.Pixels,"Clock or canvas stalled "+s.Size);
    Require(Dump(IslandRecord.Merge(prior.Data,record))==Dump(record),"Regressed memory "+s.Size);
   }
   return result;
  }
  static async Task<Sample[]> ReadBoth(Form owner,Surface[] pair,Sample[] prior){
   return await Task.WhenAll(Read(owner,pair[0],prior==null?null:prior[0]),Read(owner,pair[1],prior==null?null:prior[1]));
  }
  static async Task Run(Form owner,int seconds){
   Environment.SetEnvironmentVariable("WEBVIEW2_USER_DATA_FOLDER",Profile);
   html=File.ReadAllBytes(Path.Combine(Root,"..","..","..","..","windows06","dist","Raeveoen.html"));
   var env=await Bounded(LocalPage.Create(Profile),20000);
   Require(String.Equals(Path.GetFullPath(env.UserDataFolder).TrimEnd('\\'),Path.GetFullPath(Profile).TrimEnd('\\'),
    StringComparison.OrdinalIgnoreCase),"Wrong profile");
   Log("START WebView2="+env.BrowserVersionString+" bytes="+html.Length+" seconds="+seconds+" A=1280x720 B=960x270");
   var seed=IslandRecord.Begin();var merged=seed;
   long limit=seconds*1000L, interval=seconds<=120?5000:30000,next=400,report=0;
   bool early=false;
   Sample[] samples=null;
   using(var host=new Session(IntPtr.Zero,html,Profile)){
    var pair=await Open(host,env,owner,seed);
    Wall.Start();
    while(true){
     long delay=Math.Min(limit,next)-Wall.ElapsedMilliseconds;
     if(delay>0)await Task.Delay((int)delay);
     early=StopRequested();
     long at=Wall.ElapsedMilliseconds;
     var prior=merged;
     merged=await Checkpoint(host);
     Require(Dump(IslandRecord.Merge(prior,merged))==Dump(merged),"Regressed merged checkpoint");
     bool done=early || Wall.ElapsedMilliseconds>=limit;
     if(done || Wall.ElapsedMilliseconds>=report){
      samples=await ReadBoth(owner,pair,samples);
      var disk=IslandRecord.Load(MemoryFile);
      var a=samples[0].Data;var b=samples[1].Data;
      Log("wall_ms="+Wall.ElapsedMilliseconds+" n="+checkpoints+" A="+Dump(a)+" B="+Dump(b)+" merged="+Dump(merged)+" disk="+Dump(disk));
      Require(disk!=null && disk[2]<=merged[2] && merged[2]-disk[2]<15000,"Checkpoint missing or stale");
      Require(merged[2]<=Math.Max(a[2],b[2]) && merged[3]<=Math.Max(a[3],b[3]),"Time or story double counted");
      report=(Wall.ElapsedMilliseconds/interval+1)*interval;
     }
     if(done)break;
     next=at+700;
    }
    Wall.Stop();
   }
   var saved=IslandRecord.Load(MemoryFile);
   Require(saved!=null && Dump(saved)==Dump(merged),"Final flush did not preserve the checked record");
   Log("CLOSED wall_ms="+Wall.ElapsedMilliseconds+" checkpoints="+checkpoints+" disk="+Dump(saved));
   using(var again=new Session(IntPtr.Zero,html,Profile)){
    var pair=await Open(again,env,owner,saved);
    var restored=await ReadBoth(owner,pair,null);
    foreach(var item in restored)for(int i=0;i<12;i++)
     Require(i==2?item.Data[i]>=saved[i]:item.Data[i]==saved[i],"Reopen mismatch at field "+i);
    Log("REOPEN A="+Dump(restored[0].Data)+" B="+Dump(restored[1].Data)+" all 12 fields preserved");
   }
   Require(!failed && Dump(saved)==Dump(IslandRecord.Load(MemoryFile)),"Unexpected change on readback");
   Log((early?"STOPPED early":"PASS")+" wall_ms="+Wall.ElapsedMilliseconds+" active_ms="+samples[0].Data[2]+","+samples[1].Data[2]+
    " stories="+samples[0].Data[3]+","+samples[1].Data[3]+" merged="+Dump(saved));
  }
  [STAThread] static int Main(string[] args){
   int seconds=30;
   if(args.Length>1 || args.Length==1 && !int.TryParse(args[0],out seconds) || seconds<1 ||
     !String.Equals(Path.GetDirectoryName(Folder),Root.TrimEnd('\\'),StringComparison.OrdinalIgnoreCase) ||
     !Path.GetFileName(Folder).StartsWith("run-",StringComparison.Ordinal) || File.Exists(MemoryFile))return 2;
   Application.SetUnhandledExceptionMode(UnhandledExceptionMode.ThrowException);
   Application.EnableVisualStyles();
   int code=1;
   using(var owner=new Form()){
    owner.ShowInTaskbar=false;owner.StartPosition=FormStartPosition.Manual;
    owner.FormBorderStyle=FormBorderStyle.None;owner.SetBounds(-29000,-29000,2240,720);
    IntPtr ignored=owner.Handle;
    owner.BeginInvoke((Action)(async delegate{
     try{await Run(owner,seconds);code=0;}
     catch(Exception error){Log("FAIL "+error);}
     finally{Application.ExitThread();}
    }));
    Application.Run();
   }
   return code;
  }
 }
}
