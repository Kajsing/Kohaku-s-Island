using System;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;
using System.Threading.Tasks;

namespace Raeveoen {
 static partial class Probe {
 static async Task LiveStory(Form owner){
   Directory.CreateDirectory(Out);
   Environment.SetEnvironmentVariable("WEBVIEW2_USER_DATA_FOLDER",Profile);
   Log("HTML bytes "+Html.Length+" temp folder "+Out);
   var env=await LocalPage.Create(Profile);
   Log("Runtime "+env.BrowserVersionString);
   string prev=Path.Combine(Out,"oens-minder-05.txt"),file=Path.Combine(Out,"oens-minder-06.txt");
   string original="[1730123456789,4,125000,3,20000,64000,120000,1]";
   File.WriteAllText(prev,original);
   var seed=IslandRecord.Load(file)??IslandRecord.Load(prev)??IslandRecord.Begin();
   Surface live=null;
   int number=0;
   for(int attempt=0;attempt<36;attempt++){
     var candidate=await Hidden(env,owner,seed,0);
     int id=int.Parse(await candidate.Web.ExecuteScriptAsync("reel.findIndex(s=>s.name===document.querySelector('#chapter').textContent)+1"));
     if(id>=40 && id<=45){number=id;live=candidate;break;}
     candidate.Dispose();
   }
   if(live==null)throw new Exception("No natural Strandpost scene selected");
   int key=number<=41?8:number<=43?9:10;
   Log("Watching natural story "+number+" expecting field "+key);
   using(var host=Keeper(file,seed,live)){
     long prevTime=0;
     bool final=false;
     int writes=0;
     for(int i=0;i<64;i++){
       await Task.Delay(i==0?400:700);
       var sample=await SampleNow(host);
       var onDisk=IslandRecord.Load(file);
       if(onDisk!=null && onDisk[2]!=prevTime){prevTime=onDisk[2];writes++;Log("New physical save "+Dump(onDisk));}
       if(sample[3]>seed[3]){
         Verify(sample[3]==seed[3]+1 && sample[key]>seed[2],"Natural story gave expected keepsake");
         Verify((sample[11]>0)==(key==9),"Letter date matches presence of boat");
         Verify(Dump(onDisk)==Dump(sample),"Story saved immediately at first post-completion checkpoint");
         Verify(writes>=3 && writes<6,"Periodic save cadence "+writes+" writes over "+(sample[2]-seed[2])+" ms");
         final=true;break;
       }
     }
     Verify(final,"Natural story completed");
   }
   Verify(File.ReadAllText(prev)==original,"Old eight fields untouched");
   var finalRead=IslandRecord.Load(file);
   using(var view=await Hidden(env,owner,finalRead,0)){
      var r=await Read(view);Log("Reopened "+Dump(r));
      for(int i=0;i<12;i++)if(i!=2 && r[i]!=finalRead[i])throw new Exception("Changed field "+i);
      Verify(r[2]>=finalRead[2] && r[key]>0,"New keepsake survived independent reopen");
   }
 }
 }
}
