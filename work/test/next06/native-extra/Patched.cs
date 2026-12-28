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
 static void Verify(bool pass,string name){if(!pass)throw new Exception(name);Log("OK "+name);}
 static Session Keeper(string file,long[] memory,params Surface[] children){
   // This Session is used purely as a checkpoint holder. We never call
   // Begin, Tick or Stop. It never owns a top-level window or receives input.
   var s=new Session(IntPtr.Zero,Html,Profile);
   ((List<Surface>)Field("windows").GetValue(s)).AddRange(children);
   Field("memory").SetValue(s,memory);Field("memoryFile").SetValue(s,file);
   ((Stopwatch)Field("elapsed").GetValue(s)).Start();
   return s;
 }
 static async Task<long[]> SampleNow(Session s){
   typeof(Session).GetMethod("Checkpoint",Flags).Invoke(s,null);
   for(int i=0;i<200 && (bool)Field("checking").GetValue(s);i++)await Task.Delay(10);
   if((bool)Field("checking").GetValue(s))throw new Exception("Timed out during checkpoint");
   return (long[])Field("memory").GetValue(s);
 }
 static async Task TestRevised(Form owner){
   Directory.CreateDirectory(Out);
   Environment.SetEnvironmentVariable("WEBVIEW2_USER_DATA_FOLDER",Profile);
   Log("HTML bytes "+Html.Length+" temp folder "+Out);
   var env=await LocalPage.Create(Profile);
   Log("Runtime "+env.BrowserVersionString);
   string file=Path.Combine(Out,"test.txt");
   long[] future=IslandRecord.Parse("[2051222300000,4,125000,3,20000,64000,120000,1,23000,40000,81000,2051222400000]");
   long now=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
   using(var host=Keeper(file,future,await Hidden(env,owner,future,0))){
     var clean=await SampleNow(host);
     long end=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
     Log("Clock rollback "+Dump(clean));
     Verify(clean[0]>=now && clean[0]<=end && clean[11]>=now && clean[11]<=end,"Both future dates clamped");
     for(int i=1;i<=10;i++)if(i!=2 && clean[i]!=future[i])throw new Exception("Lost field "+i);
     Verify(clean[2]>=future[2],"Other ten values intact");
   }
   var repaired=IslandRecord.Load(file);
   using(var check=await Hidden(env,owner,repaired,0)){
     var second=await Read(check);
     Verify(repaired[11]>=now && second[11]==repaired[11] && second[0]==repaired[0] && second[9]==40000,"Reopened with repaired dates");
   }
   string pair=Path.Combine(Out,"pair.txt");
   var a=IslandRecord.Parse("[1730123456789,4,125000,3,20000,64000,120000,1,110000,-1,-1,-1]");
   var b=IslandRecord.Parse("[1730123456789,4,123000,4,21000,61000,110000,1,-1,121000,122000,1730123530123]");
   using(var left=await Hidden(env,owner,a,0))
   using(var right=await Hidden(env,owner,b,320))
   using(var third=await Hidden(env,owner,null,640)){
     var one=await Read(left);var two=await Read(right);var three=await Read(third);
     Log("Three raw snapshots "+Dump(one)+" / "+Dump(two)+" / "+Dump(three));
     Verify(one[8]==110000 && one[9]==-1 && two[8]==-1 && two[9]==121000 && three[3]==0 && three[8]==-1 && three[9]==-1,"Three independent views");
     Verify(await left.Web.ExecuteScriptAsync("typeof islandSeed==='undefined' && localStorage.getItem('raeveoen.island.06')===null")=="true","No shared storage or stale start data");
     using(var host=Keeper(pair,Sample,left,right)){
       var merged=await SampleNow(host);Log("Merged "+Dump(merged));
       Verify(merged[2]>=125000 && merged[2]<130000 && merged[3]==4 && merged[4]==20000 && merged[5]==61000 && merged[6]==120000 && merged[7]==1 && merged[8]==110000 && merged[9]==121000 && merged[10]==122000 && merged[11]==1730123530123,"Old and new fields merged");
       Verify(Dump(merged)==Dump(IslandRecord.Load(pair)),"New keepsakes on disk before stop");
     }
   }
   using(var view=await Hidden(env,owner,IslandRecord.Load(pair),0)){
      var r=await Read(view);Verify(r[8]==110000 && r[9]==121000 && r[10]==122000 && r[11]==1730123530123,"Reopened after shared session");
   }
   var cur=Sample;
   string visits=Path.Combine(Out,"short.txt");
   for(int n=0;n<2;n++){
    long[] final=null;
    using(var host=Keeper(visits,cur,await Hidden(env,owner,cur,0))){
      for(int i=0;i<9;i++){
       await Task.Delay(i==0?400:700);
       final=await SampleNow(host);
      }
      var first=IslandRecord.Load(visits);
      Log("Short visit "+n+" from "+cur[2]+" before exit "+first[2]+" pending "+final[2]);
      Verify(first[2]<final[2],"Pending time buffered");
    }
    cur=IslandRecord.Load(visits);
    Verify(cur[2]==final[2],"Exit flushed latest sample "+cur[2]);
   }
   Verify(cur[2]>Sample[2]+10000,"Repeated short visits accumulate");
 }
 }
}
