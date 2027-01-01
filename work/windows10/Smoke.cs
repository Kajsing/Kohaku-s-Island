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
        [DllImport("user32.dll")] static extern bool PrintWindow(IntPtr hwnd,IntPtr hdc,uint mode);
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
            Check(Program.Parse(new[] {"/c:123"}, out parent) == Mode.Settings && parent.ToInt64()==123, "/c:123");
            Check(Program.Parse(new[] {"-C"},out parent)==Mode.Settings && parent==IntPtr.Zero, "-C");
            Check(Program.Parse(new[] {"/c","492"},out parent)==Mode.Settings && parent.ToInt64()==492, "/c HWND");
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
                {
                    Check(await web.ExecuteScriptAsync("window.blocked===true") == "true", "CSP blocked fetch");
                    // This isolated stub has no island. Test the checkpoint script against bad snapshots.
                    const string badSnapshot=@"(()=>{
                        const base={schema:10,picnic:0,lastVisit:null,friends:0,met:null,reef:0,shoreAt:null,
                            nightbook:0,nestAt:null,rituals:0,waveAt:null,imprintAt:null};
                        for(const invalid of [{schema:9},{picnic:-1},{picnic:1.5},{picnic:1024},{lastVisit:0},
                            {lastVisit:1.5},{lastVisit:'1'},{lastVisit:-1},{reef:1},{shoreAt:1730123456789},
                            {reef:32768,shoreAt:1730123456789},{reef:1,shoreAt:1.5},
                            {reef:0.5,shoreAt:1730123456789},{friends:2},{met:1730123456789},
                            {nightbook:-1,nestAt:1730123456789},{nightbook:32768,nestAt:1730123456789},
                            {nightbook:1},{nestAt:1730123456789},{nightbook:1,nestAt:1.75},
                            {rituals:1},{rituals:2},{rituals:-1},{rituals:32},{rituals:16.5},
                            {waveAt:1730123456789},{imprintAt:1730123456789},{rituals:3,waveAt:1730123456789},
                            {rituals:3,waveAt:0,imprintAt:1730123456789},{rituals:2,imprintAt:2.5}]){
                            window.islandSnapshot=()=>({...base,...invalid});
                            if(("+IslandRecord.Read+@")!==null)return false;
                        }
                        delete window.islandSnapshot;return true;
                    })()";
                    Check(await web.ExecuteScriptAsync(badSnapshot)=="true","Invalid WebView2 album snapshots rejected");
                }
                else
                {
                    Check(await web.ExecuteScriptAsync(
                        "(()=>{const m=window.islandSnapshot();return window.islandSeed===undefined&&"+
                        "document.documentElement.lang==='en'&&document.title.includes('Kohaku')&&"+
                        "m.schema===10&&m.picnic===0&&Number.isSafeInteger(m.lastVisit)&&"+
                        "window.islandSettings===undefined&&window.islandPreview===undefined&&m.friends===0&&m.met===null&&m.reef===0&&m.shoreAt===null&&"+
                        "m.nightbook===0&&m.nestAt===null&&m.rituals===0&&m.waveAt===null&&m.imprintAt===null&&"+
                        "IslandLife.key==='raeveoen.island.10'&&reel.length===100&&moments.length===25&&"+
                        "typeof KaniHome==='function'&&"+
                        "typeof drawSumi==='function'&&typeof SumiReef.draw==='function'})()")=="true",
                        "New island, private seed removed, 100 stories, 25 interludes, reef and coconut house");
                    if(name=="saver")
                    {
                        await TestFriendship(web);
                        await TestReef(web);
                        await TestNight(web);
                        await TestPicnic(web);
                    }
                }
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

        static async Task TestFriendship(CoreWebView2 web)
        {
            const string script=@"(()=>{
                const seed=window.islandSnapshot(), date=Date.now();
                const book=IslandLife.empty(date,7);
                const canvas=document.createElement('canvas');
                canvas.width=640;canvas.height=360;
                const ctx=canvas.getContext('2d',{willReadFrequently:true});
                ctx.scale(1/3,1/3);
                for(let i=45;i<60;i++){
                    const scene=reel[i];
                    ctx.clearRect(0,0,1920,1080);
                    playAct(ctx,i,scene.still,scene.still,{day:1,night:0,sunset:0,wind:.25,
                        actorScale:.3,world:IslandLife.sample(book,145,date)},0);
                    if(!ctx.getImageData(0,0,640,360).data.some((v,i)=>i%4===3&&v>50))return false;
                    IslandLife.complete(book,i,0,date+(i-45)*1000);
                    if(book.friends!==(1<<(i-44))-1||book.met!==date)return false;
                }
                const actual=window.islandSnapshot();
                return book.next===60&&book.friends===32767&&book.reef===0&&book.shoreAt===null&&
                    IslandLife.friendship(book,date+172800000).bond===3&&
                    actual.friends===seed.friends&&actual.met===seed.met;
            })()";
            Check(await web.ExecuteScriptAsync(script)=="true",
                "Fifteen friendship frames, full mask, first meeting and clock-based friendship");
        }

        static async Task TestReef(CoreWebView2 web)
        {
            const string script=@"(()=>{
                const seed=window.islandSnapshot(), date=Date.now(), day=86400000;
                const book=IslandLife.empty(date,7);
                const canvas=document.createElement('canvas');
                canvas.width=640;canvas.height=360;
                const ctx=canvas.getContext('2d',{willReadFrequently:true});
                ctx.scale(1/3,1/3);
                function paint(scene,age,wall){
                    const i=scene.id;
                    if(!SumiReef.is(i))return false;
                    const o={day:1,night:0,sunset:0,wind:.25,actorScale:.3,world:IslandLife.sample(book,145,wall)};
                    ctx.clearRect(0,0,1920,1080);
                    o.reefLight=SumiReef.extent(i,age,o);
                    if(o.reefLight>0)SumiReef.draw(ctx,age,o,i,age,o.reefLight);
                    const before=canvas.toDataURL();
                    playAct(ctx,i,age,age,o,0);
                    return before!==canvas.toDataURL();
                }
                for(let i=60;i<75;i++){
                    if(!paint(reel[i],reel[i].still,date))return 'frame '+(i+1);
                    IslandLife.complete(book,i,0,date+(i-60)*1000);
                    if(book.reef!==(1<<(i-59))-1||book.shoreAt!==date)return 'memory '+(i+1);
                }
                if(book.next!==75||book.friends!==0||book.met!==null||book.nightbook!==0||book.nestAt!==null)return 'crossed album boundary';
                IslandLife.complete(book,60,0,date+4*day);
                if(book.shoreAt!==date||book.reef!==32767)return 'repeat visit';
                for(const [delta,seats] of [[0,1],[day-1,1],[day,2],[3*day-1,2],[3*day,3]]){
                    if(IslandLife.sample(book,145,date+delta).seats!==seats)return 'seats '+delta;
                }
                // At a fixed tide and camera, inspect only the cave and the two seat locations.
                function shore(record,days){
                    const world=IslandLife.sample(record,145,date+days*day);
                    ctx.clearRect(0,0,1920,1080);
                    SumiReef.draw(ctx,8,{world,night:0},110,8,1);
                    const pixels=(x,y,w,h)=>ctx.getImageData(x,y,w,h).data.join();
                    return {cave:pixels(480,207,54,46),second:pixels(403,270,34,16),third:pixels(449,270,34,16)};
                }
                const blank=shore(IslandLife.empty(date,7),0),first=shore(book,0),next=shore(book,1),last=shore(book,3);
                if(blank.cave===first.cave||first.second===next.second||first.third!==next.third||
                   next.third===last.third||next.second!==last.second)return 'reef pixels';
                for(const scene of moments.slice(10,15))
                    if(!paint(scene,scene.seconds/2,date+3*day))return 'interlude '+scene.id;
                const actual=window.islandSnapshot();
                return actual.reef===seed.reef&&actual.shoreAt===seed.shoreAt;
            })()";
            string result=await web.ExecuteScriptAsync(script);
            Check(result=="true","Fifteen reef frames, five interludes, separate memories and seats at 24/72 hours ("+result+")");
        }

        static async Task TestNight(CoreWebView2 web)
        {
            const string script=@"(()=>{
                const seed=window.islandSnapshot(), date=Date.now(), day=86400000;
                const book=IslandLife.empty(date,7);
                const canvas=document.createElement('canvas');
                canvas.width=640;canvas.height=360;
                const ctx=canvas.getContext('2d',{willReadFrequently:true});
                ctx.scale(1/3,1/3);
                const paint=(scene,wall)=>{
                    const age=scene.still??(scene.seconds/2);
                    const o={day:0,night:1,sunset:0,wind:.25,actorScale:.3,world:IslandLife.sample(book,145,wall)};
                    ctx.clearRect(0,0,1920,1080);
                    playAct(ctx,scene.id,age,age,o,0);
                    return ctx.getImageData(0,0,640,360).data.some((v,i)=>i%4===3&&v>50);
                };
                function house(wall,index=75){
                    const o={world:IslandLife.sample(book,145,wall),night:1,wind:.25};
                    ctx.clearRect(0,0,1920,1080);
                    KaniHome(ctx,8,o,index,8);
                    return [o.world.home,ctx.getImageData(373,175,88,78).data.join()];
                }
                const blank=house(date);
                if(blank[0]!==0)return 'premature house';
                for(let i=75;i<90;i++){
                    if(!paint(reel[i],date))return 'frame '+(i+1);
                    IslandLife.complete(book,i,0,date+(i-75)*1000);
                    if(book.nightbook!==((1<<(i-74))-1)||book.nestAt!==date)return 'memory '+(i+1);
                }
                if(book.next!==90||book.stories!==15||book.friends||book.reef||book.rituals||book.crown!==0)
                    return 'album boundary';
                let prev=blank[1];
                for(const [d,level] of [[0,1],[1,2],[2,3],[3,4],[5,5]]){
                    const wall=date+d*day;
                    const [step,pixels]=house(wall);
                    if(step!==level||pixels===prev||(d&&house(wall-1)[1]!==prev))return 'house '+d;
                    prev=pixels;
                }
                if(house(date+5*day,119)[1]===prev)return 'empty window';
                for(let i=0;i<5;i++){
                    const scene=moments[15+i], wall=date+i*1000;
                    if(!paint(scene,wall))return 'tradition '+i;
                    IslandLife.complete(book,scene.id,0,wall);
                    if(book.rituals!==((1<<(i+1))-1))return 'mask '+i;
                }
                for(let i=0;i<5;i++){
                    const scene=moments[15+i], wall=date+4*day;
                    if(!paint(scene,wall))return 'revisit '+i;
                    IslandLife.complete(book,scene.id,0,wall);
                }
                if(book.waveAt!==date||book.imprintAt!==date+1000||book.next!==90||book.stories!==15)
                    return 'tradition dates';
                for(const [key,base] of [['waveDays',date],['imprintDays',date+1000]]){
                    if(IslandLife.sample(book,145,base+2*day-1)[key]!==1||
                       IslandLife.sample(book,145,base+2*day)[key]!==2)return key;
                }
                IslandLife.complete(book,75,0,date+7*day);
                if(book.nestAt!==date||book.nightbook!==32767)return 'repeat visit';
                const actual=window.islandSnapshot();
                return actual.nightbook===seed.nightbook&&actual.rituals===seed.rituals;
            })()";
            string result=await web.ExecuteScriptAsync(script);
            Check(result=="true","Fifteen night frames, five traditions twice, five house stages, window and dates ("+result+")");
        }

        static async Task TestPicnic(CoreWebView2 web)
        {
            const string script=@"(()=>{
                const date=Date.now(), day=86400000, book=IslandLife.empty(date,7);
                const canvas=document.createElement('canvas');
                canvas.width=640;canvas.height=360;
                const ctx=canvas.getContext('2d',{willReadFrequently:true});
                ctx.scale(1/3,1/3);
                const paint=(scene,wall)=>{
                    const age=scene.still??(scene.seconds/2);
                    const o={day:1,night:0,sunset:0,wind:.25,actorScale:.3,world:IslandLife.sample(book,145,wall)};
                    ctx.clearRect(0,0,1920,1080);
                    playAct(ctx,scene.id,age,age,o,0);
                    return ctx.getImageData(0,0,640,360).data.some((v,i)=>i%4===3&&v>50);
                };
                for(let i=90;i<100;i++){
                    if(!paint(reel[i],date))return 'frame '+(i+1);
                    IslandLife.complete(book,i,0,date+(i-90)*1000);
                    if(book.picnic!==((1<<(i-89))-1)||book.nightbook)return 'picnic '+(i+1);
                }
                if(book.next!==0||book.stories!==10||book.friends||book.reef||book.rituals)
                    return 'album boundary';
                for(const scene of moments.slice(20)){
                    if(!paint(scene,date+7*day))return 'interlude '+scene.id;
                    IslandLife.complete(book,scene.id,0,date);
                }
                if(book.picnic!==1023||book.rituals||book.stories!==10||book.next!==0)return 'interlude leak';
                for(const [delta,level] of [[3,1],[7,2],[30,3],[100,4]]){
                    book.lastVisit=date+(delta-1)*day;
                    const wall=date+delta*day;
                    if(IslandLife.welcome(book,wall-1).guestLevel!==level-1||
                       IslandLife.welcome(book,wall).guestLevel!==level||
                       !IslandLife.welcome(book,wall).milestone||
                       !paint(moments[20],wall))return 'welcome '+delta;
                    book.lastVisit=wall;
                    if(IslandLife.welcome(book,wall).milestone)return 'repeat '+delta;
                }
                return IslandLife.welcome(book,book.lastVisit+3*day).awayDays===3;
            })()";
            string result=await web.ExecuteScriptAsync(script);
            Check(result=="true","Ten picnic stories, five interludes and four age-based greetings ("+result+")");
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
                firstRecord[12]=1;firstRecord[13]=firstRecord[0];
                secondRecord[12]=16384;secondRecord[13]=4070908800000L;
                firstRecord[14]=8192;firstRecord[15]=4070908800000L;
                secondRecord[0]-=86400000L;
                secondRecord[14]=2;secondRecord[15]=secondRecord[0];
                firstRecord[16]=16;firstRecord[17]=4070908800000L;
                secondRecord[16]=512;secondRecord[17]=secondRecord[0];
                firstRecord[18]=5;firstRecord[19]=4070908800000L;
                secondRecord[18]=26;secondRecord[20]=4070908800000L;
                firstRecord[21]=1;firstRecord[22]=4070908800000L;
                secondRecord[21]=512;secondRecord[22]=secondRecord[0];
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
                Check(liveLeft[12]==1 && liveLeft[13]==firstRecord[13] && liveRight[12]==16384 &&
                    liveRight[13]>=secondRecord[0] && liveRight[13]<=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
                    "Independent friendship masks and future meeting adjustment");
                Check(liveLeft[14]==8192 && liveLeft[15]>=firstRecord[0] &&
                    liveLeft[15]<=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() &&
                    liveRight[14]==2 && liveRight[15]==secondRecord[15],
                    "Independent reef masks and future shore date adjustment");
                long now=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
                Check(liveLeft[16]==16 && liveLeft[17]>=firstRecord[0] && liveLeft[17]<=now &&
                    liveRight[16]==512 && liveRight[17]==secondRecord[17] &&
                    liveLeft[18]==5 && liveLeft[19]>=firstRecord[0] && liveLeft[19]<=now && liveLeft[20]==-1 &&
                    liveRight[18]==26 && liveRight[19]==-1 && liveRight[20]>=secondRecord[0] && liveRight[20]<=now,
                    "Independent night, wave and footprint memories and future dates adjusted");
                var union=IslandRecord.Merge(liveRight,liveLeft);
                Check(liveLeft[21]==1 && liveRight[21]==512 && union[21]==513 &&
                    liveLeft[22]>=firstRecord[0] && liveLeft[22]<=now &&
                    liveRight[22]>=firstRecord[0] && liveRight[22]<=now &&
                    union[22]==Math.Max(liveLeft[22],liveRight[22]),
                    "Independent picnic stories merge with the most recent visit");
                Check(union[16]==528 && union[17]==secondRecord[17] && union[18]==31 &&
                    union[19]==liveLeft[19] && union[20]==liveRight[20] && liveRight[16]==512 && liveLeft[18]==5,
                    "Both night stories, five traditions, first dates and input records preserved");
                Check(union[12]==16385 && union[13]==firstRecord[13] && liveRight[12]==16384,
                    "Distinct stories on two screens and the earliest meeting survive");
                Check(union[14]==8194 && union[15]==secondRecord[15] && liveRight[14]==2,
                    "Both reef stories and the earliest shore date survive independently");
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
            string exe = Path.Combine(Root, "Kohakus-Island.scr");
            File.Copy(Path.Combine(Root, "..", "dist", "Kohakus-Island.scr"), exe, true);
            var info = FileVersionInfo.GetVersionInfo(exe);
            Check(info.FileVersion=="1.0.0.0", "Release executable version");
            Check(info.ProductName==Program.Title && info.FileDescription==Program.Title,
                "Screensaver title and product name");
            File.WriteAllBytes(Path.Combine(Root, "Kohakus-Island.html"), html);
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
            const string fifth="[1730123456789,4,125000,3,20000,64000,120000,1]";
            const string sixth="[1730123456789,4,122000,3,-1,61000,110000,1,111000,120000,121000,1730123530123]";
            var a=IslandRecord.Parse(fifth);
            var b=IslandRecord.Parse(sixth);
            Check(a!=null && b!=null && IslandRecord.Parse("[1,2,3]")==null &&
                  IslandRecord.Parse("[1730123456789,4,125000,3,20000,64000,999000,1]")==null &&
                  IslandRecord.Parse("invalid")==null,"Only valid island records");
            Check(a.Length==23 && a[11]==-1 && a[9]==-1 && a[12]==0 && a[13]==-1 && a[14]==0 && a[15]==-1 &&
                  b.Length==23 && b[12]==0 && b[13]==-1 && b[14]==0 && b[15]==-1 &&
                  b[16]==0 && b[17]==-1 && b[18]==0 && b[19]==-1 && b[20]==-1 && b[21]==0 && b[22]==-1,
                  "No invented mail, meetings, reef visits, night stories or traditions on migration");
            const string prefix="[1730123456789,4,125000,3,20000,64000,120000,1,-1,-1,-1,-1,";
            foreach(var bad in new[]{"1]","0,1730123530123]","1,-1]","32768,1730123530123]",
                "-1,1730123530123]","0.5,1730123530123]","1,4102444800001]","0,-1,1]"})
                Check(IslandRecord.Parse(prefix+bad)==null,"Reject invalid friendship "+bad);
            Check(IslandRecord.Parse(prefix+"0,-1]")!=null &&
                  IslandRecord.Parse(prefix+"32767,1.730123530123e12]")!=null &&
                  IslandRecord.Parse(sixth,14)==null && IslandRecord.Parse(fifth,12)==null,
                  "Complete friendship records accepted, truncated legacy formats rejected");
            const string seventh=prefix+"21845,1730123567123]";
            const string shore=prefix+"21845,1730123567123,";
            foreach(var bad in new[]{"1]","0,1730123530123]","1,-1]","32768,1730123530123]",
                "-1,1730123530123]","0.5,1730123530123]","1,4102444800001]","1,0]","1,1.25]",
                "0,-1,1]","0,null]","0,NaN]","1,Infinity]"})
                Check(IslandRecord.Parse(shore+bad)==null,"Reject invalid reef "+bad);
            Check(IslandRecord.Parse(shore+"0,-1]",16)!=null &&
                  IslandRecord.Parse(prefix+"0,-1,32767,1.730123530123e12]",16)!=null &&
                  IslandRecord.Parse(seventh,IslandRecord.Count)==null &&
                  IslandRecord.Parse(shore+"0,-1]",14)==null && IslandRecord.Parse(new string('0',321))==null,
                  "Independent reef album accepted, incorrect lengths rejected");
            const string eighth=shore+"10922,1730123599123]";
            const string night=shore+"10922,1730123599123,";
            foreach(var bad in new[]{"0,-1,0,-1]","1,-1,0,-1,-1]","0,1730123599123,0,-1,-1]",
                "32768,1730123599123,0,-1,-1]","0,-1,1,-1,-1]","0,-1,2,-1,-1]",
                "0,-1,0,1730123599123,-1]","0,-1,0,-1,1730123599123]","0,-1,3,1730123599123,-1]",
                "0,-1,32,-1,-1]","0,-1,-1,-1,-1]","0,-1,4.5,-1,-1]","0,-1,1,1,-1]",
                "0,-1,3,1730123599123,4102444800001]","0,-1,1,1730123599123.5,-1]","0,-1,0,-1,-1,-1]"})
                Check(IslandRecord.Parse(night+bad)==null,"Reject invalid night record "+bad);
            Check(IslandRecord.Parse(night+"0,-1,31,1730123599123,1730123599123]",21)!=null &&
                  IslandRecord.Parse(night+"32767,1730123599123,28,-1,-1]",21)!=null &&
                  IslandRecord.Parse(eighth,21)==null && IslandRecord.Parse(night+"0,-1,0,-1,-1]",16)==null,
                  "Night album and traditions are independent and require exact format lengths");
            Check(IslandRecord.Parse("[1730123456789,4,122000,3,-1,61000,110000,1,111000,120000,121000,-1]")==null &&
                  IslandRecord.Parse("[1730123456789,4,122000,3,-1,61000,110000,1,111000,120000,123000,1730123530123]")==null,"Only a complete envelope is accepted");
            var merged=IslandRecord.Merge(a,b);
            Check(merged[2]==125000 && merged[4]==20000 && merged[5]==61000 && merged[6]==120000, "Two screens share progress without double-counting time");
            var folder=Directory.CreateDirectory(Path.Combine(Root,"migration")).FullName;
            var filename=Path.Combine(folder,IslandRecord.Name);
            var file5=Path.Combine(folder,"oens-minder-05.txt");
            var file6=Path.Combine(folder,"oens-minder-06.txt");
            var file7=Path.Combine(folder,"oens-minder-07.txt");
            var file8=Path.Combine(folder,"oens-minder-08.txt");
            var file9=Path.Combine(folder,"oens-minder-09.txt");
            File.WriteAllText(file9,eighth);
            File.WriteAllText(file8,seventh);
            File.WriteAllText(file5,fifth);File.WriteAllText(file6,"[]");File.WriteAllText(file7,sixth);
            File.WriteAllText(filename,eighth);
            Check(IslandRecord.Resume(folder)[2]==125000,"0.5 fallback when newer files are incomplete");
            File.WriteAllText(file6,sixth);
            Check(IslandRecord.Resume(folder)[9]==120000 && IslandRecord.Resume(folder)[13]==-1,
                  "Read 0.6 before 0.5 when no valid 0.7, 0.8 or 0.9 record exists");
            File.WriteAllText(file7,seventh);
            var one=IslandRecord.Resume(folder);
            Check(one[12]==21845 && one[13]==1730123567123 && one[14]==0 && one[15]==-1,
                  "Read 0.7 before 0.6, preserve friendship and start with no reef visit");
            File.WriteAllText(file8,eighth);
            var prior=IslandRecord.Resume(folder);
            Check(prior[12]==21845 && prior[13]==1730123567123 && prior[14]==10922 && prior[15]==1730123599123 &&
                  prior[16]==0 && prior[17]==-1 && prior[18]==0 && prior[19]==-1 && prior[20]==-1,
                  "Read 0.8 before 0.7, preserve both albums and leave Kani's book empty");
            const string ninth=night+"32767,1730123600123,31,1730123600123,1730123600456]";
            File.WriteAllText(file9,ninth);
            var priorNight=IslandRecord.Resume(folder);
            Check(priorNight[16]==32767 && priorNight[17]==1730123600123 && priorNight[18]==31 &&
                  priorNight[19]==1730123600123 && priorNight[20]==1730123600456 &&
                  priorNight[21]==0 && priorNight[22]==-1 && priorNight[0]==1730123456789,
                  "Read 0.9 before 0.8, preserve its original age, albums and traditions");
            var picnic=ninth.Substring(0,ninth.Length-1)+",";
            foreach (var bad in new[]{"1024,-1]","1.5,-1]","-1,-1]","0]","0,null]","0,0]",
                "0,1730123600123.1]","0,4102444800001]","0,NaN]","1,-1,0]"})
                Check(IslandRecord.Parse(picnic+bad)==null,"Reject invalid picnic record "+bad);
            Check(IslandRecord.Parse(picnic+"1023,-1]",23)!=null &&
                  IslandRecord.Parse(picnic+"0,1730123600123]",23)!=null &&
                  IslandRecord.Parse(ninth,23)==null && IslandRecord.Parse(picnic+"0,-1]",21)==null,
                  "Picnic and last visit are independent. Require exactly 23 fields for 1.0");
            File.WriteAllText(filename,picnic+"651,4070908800000]");
            var corrected=IslandRecord.Resume(folder);
            Check(corrected[21]==651 && corrected[22]>=1730123600123 &&
                  corrected[22]<=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
                  "A clock rollback cannot make a future visit win every merge");
            var two=IslandRecord.Parse(prefix+"10922,1730123545123]");
            merged=IslandRecord.Merge(IslandRecord.Merge(merged,one),two);
            var again=IslandRecord.Merge(merged,one);
            Check(again[12]==32767 && again[13]==1730123545123 && one[12]==21845,
                  "Union is idempotent and preserves the earlier meeting");
            var shoreOne=IslandRecord.Parse(shore+"10922,1730123599123]");
            var shoreTwo=IslandRecord.Parse(shore+"21845,1730123588123]");
            merged=IslandRecord.Merge(IslandRecord.Merge(merged,shoreOne),shoreTwo);
            again=IslandRecord.Merge(merged,shoreOne);
            Check(again[14]==32767 && again[15]==1730123588123 && shoreOne[14]==10922 &&
                  again[13]==1730123545123,"Repeat visits preserve the first shore date separately");
            var homeOne=IslandRecord.Parse(night+"10922,1730123600123,5,1730123600321,-1]");
            var homeTwo=IslandRecord.Parse(night+"21845,1730123601345,27,1730123600123,1730123600456]");
            merged=IslandRecord.Merge(merged,IslandRecord.Merge(homeOne,homeTwo));
            again=IslandRecord.Merge(merged,homeOne);
            Check(again[16]==32767 && again[17]==1730123600123 && again[18]==31 &&
                  again[19]==1730123600123 && again[20]==1730123600456 && homeOne[18]==5,
                  "Night stories and traditions preserve the first visit and two distinct dates");
            var earlier=IslandRecord.Parse(picnic+"341,1730123601456]");
            var later=IslandRecord.Parse(picnic+"682,1730123602456]");
            var combined=IslandRecord.Merge(later,earlier);
            Check(combined[21]==1023 && combined[22]==1730123602456 && later[21]==682 &&
                  IslandRecord.Merge(earlier,later)[22]==combined[22],
                  "Merge picnic stories by union and visits by maximum in either order");
            merged[21]=combined[21]; merged[22]=combined[22];
            IslandRecord.Save(filename,b);IslandRecord.Save(filename,merged);
            var invalid=(long[])merged.Clone();invalid[19]=-1;
            IslandRecord.Save(filename,invalid);
            var restore=IslandRecord.Resume(folder);
            Check(restore!=null && restore[4]==20000 && restore[6]==120000 && restore[12]==32767 &&
                restore[13]==1730123545123 && restore[14]==32767 && restore[15]==1730123588123 &&
                restore[16]==32767 && restore[17]==1730123600123 && restore[18]==31 &&
                restore[19]==1730123600123 && restore[20]==1730123600456 &&
                File.ReadAllText(file5)==fifth && File.ReadAllText(file6)==sixth && File.ReadAllText(file7)==seventh &&
                File.ReadAllText(file8)==eighth && File.ReadAllText(file9)==ninth &&
                restore[21]==1023 && restore[22]==1730123602456,
                "Prefer 1.0 on readback, ignore invalid updates and keep five earlier files intact");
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
                var actual=IslandRecord.Parse(state,IslandRecord.Count);
                Check(actual!=null && actual[0]==restore[0] && actual[1]==4 && actual[2]>=restore[2] &&
                  actual[3]==3 && actual[4]==20000 && actual[5]==61000 && actual[6]==120000 && actual[7]==1 &&
                    actual[8]==111000 && actual[9]==120000 && actual[10]==121000 && actual[11]==1730123530123 &&
                    actual[12]==32767 && actual[13]==1730123545123 && actual[14]==32767 && actual[15]==1730123588123 &&
                    actual[16]==32767 && actual[17]==1730123600123 && actual[18]==31 &&
                    actual[19]==1730123600123 && actual[20]==1730123600456 &&
                    actual[21]==1023 && actual[22]>=restore[22] &&
                    actual[22]<=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
                  "All memories intact after reopening");
                restore=actual;
            }
        }

        // Native drop-downs omit their selected text when an ancestor has
        // WS_VISIBLE cleared. Use an entirely transparent, non-activating
        // off-screen form so the OS paints the actual closed controls.
        sealed class OffscreenSettings : SettingsDialog
        {
            internal OffscreenSettings(string profile,string html) : base(profile,html)
            {
                Opacity=0;
                ShowInTaskbar=false;
                StartPosition=FormStartPosition.Manual;
                Location=new Point(-27000,-27000);
            }
            protected override bool ShowWithoutActivation { get { return true; } }
            protected override void OnShown(EventArgs args) { }
        }

        static async Task CaptureSettings(SettingsDialog dialog)
        {
            // Draw the hidden native controls and overlay the WebView's own
            // capture. No screen pixels from other windows enter the test.
            var sample=dialog.Sample;
            using (var stream=new MemoryStream())
            using (var output=new Bitmap(dialog.ClientSize.Width,dialog.ClientSize.Height))
            {
                await sample.Web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,stream);
                stream.Position=0;
                using (var view=new Bitmap(stream))
                {
                    var screen=dialog.PointToScreen(Point.Empty);
                    var pos=sample.PointToScreen(Point.Empty);
                    var bounds=new Rectangle(pos.X-screen.X,pos.Y-screen.Y,view.Width,view.Height);
                    Check(dialog.ClientRectangle.Contains(bounds) && view.Size==sample.ClientSize,
                          "Live preview respects dialog bounds");
                    using (var native=new Bitmap(dialog.Width,dialog.Height))
                    using (var graphics=Graphics.FromImage(output))
                    {
                        dialog.DrawToBitmap(native,new Rectangle(Point.Empty,dialog.Size));
                        graphics.DrawImageUnscaled(native,dialog.Left-screen.X,dialog.Top-screen.Y);
                        graphics.DrawImageUnscaled(view,bounds.Location);
                        foreach(Control control in dialog.Controls[0].Controls)
                        {
                            var box=control as ComboBox;
                            if(box==null) continue;
                            using(var bmp=new Bitmap(box.Width,box.Height))
                            {
                                using(var nativeBox=Graphics.FromImage(bmp))
                                {
                                    var hdc=nativeBox.GetHdc();
                                    try { Check(PrintWindow(box.Handle,hdc,3),"Printed "+box.AccessibleName); }
                                    finally { nativeBox.ReleaseHdc(hdc); }
                                }
                                Check(box.Text==box.SelectedItem.ToString() && box.Text.Length>0, "Selection "+box.Text);
                                graphics.DrawImageUnscaled(bmp,dialog.PointToClient(box.PointToScreen(Point.Empty)));
                            }
                        }
                    }
                    output.Save(Path.Combine(Root,"settings.png"),System.Drawing.Imaging.ImageFormat.Png);
                }
            }
        }

        static async Task TestSettings(CoreWebView2Environment env,string html)
        {
            var folder=Directory.CreateDirectory(Path.Combine(Root,"settings-"+Guid.NewGuid().ToString("N"))).FullName;
            var file=Path.Combine(folder,SaverSettings.Name);
            var profile=Path.Combine(folder,"WebView2");
            var initial=new SaverSettings();
            var custom=new SaverSettings(4,45,2,0,true);
            Check(SaverSettings.Load(folder).Script=="{season:'auto',size:30,light:0,pace:'normal',eco:false}" &&
                  !File.Exists(file), "Default settings use the calendar, 30%, changing light and balanced pace");
            foreach(var bad in new[]{"","0,30,0,1","0,30,0,1,1,0","5,30,1,2,1","0,31,0,1,0","0,0,0,1,0",
                "0,105,1,1,1","0,55,4,0,1","1,45,2,3,1","3,20,2,2,2","3,20,2,2,-1","4,35,3,1,true",
                "0,35,3,0,1);alert(1)","4,25,2,2,1"+new string('0',40)})
            {
                File.WriteAllText(file,bad);
                Check(SaverSettings.Load(folder).Script==initial.Script && File.ReadAllText(file)==bad,
                      "Invalid settings ignored without overwriting the file");
            }
            Check(initial.Save(folder),"Replace invalid settings on explicit save");
            using(var dialog=new SettingsDialog(profile,html))
            {
                dialog.SelectSettings(custom);
                Check(dialog.Selection.Script==custom.Script && SaverSettings.Load(folder).Script==initial.Script,
                      "Editing or canceling keeps the previous settings");
            }
            using(var dialog=new OffscreenSettings(profile,html))
            {
                dialog.Show();
                await dialog.StartPreview(env);
                var sample=dialog.Sample;
                Check(dialog.Opacity==0 && !dialog.ShowInTaskbar && !SystemInformation.VirtualScreen.IntersectsWith(dialog.Bounds) &&
                      sample!=null && sample.Ready && sample.Web.IsMuted,
                      "Hidden settings dialog shows the real silent WebView2 island");
                var web=sample.Web;
                Check(await web.ExecuteScriptAsync("typeof window.islandPreview==='function' && "+
                    "window.islandSettings===undefined && window.islandSeed===undefined")=="true",
                      "Preview hook is enabled only on the settings page and private input is removed");
                var size=dialog.ClientSize;
                var before=sample.ClientSize;
                dialog.ClientSize=new Size(size.Width+288,size.Height+162);
                await Task.Delay(420);
                Check(sample.Width>before.Width && sample.Height>before.Height,
                      "Live sample follows dialog resizing");
                dialog.ClientSize=size;
                await web.ExecuteScriptAsync("const applyPreview=window.islandPreview;"+
                    "window.islandPreview=s=>{window.applied=s;applyPreview(s)}");
                for(int season=0;season<5;season++)
                {
                    var value=new SaverSettings(season,20+20*season,season%4,season%3,season%2==0);
                    dialog.SelectSettings(value);
                    string expected="JSON.stringify(window.applied)===JSON.stringify("+value.Script+")";
                    Check(await web.ExecuteScriptAsync(expected)=="true","Preview receives validated settings "+season);
                    await Task.Delay(100);
                }
                ((Button)dialog.Controls[0].Controls["defaults"]).PerformClick();
                Check(dialog.Selection.Script==initial.Script && File.ReadAllText(file)=="0,30,0,1,0",
                      "Use defaults restores all controls without saving");
                dialog.SelectSettings(custom);
                // The live tree and roof dissolve over 2.58 seconds at the selected frame rate.
                // Capture the settled season, including when the preview uses energy saver.
                await Task.Delay(4400);
                Check(await web.ExecuteScriptAsync("JSON.stringify(window.applied)===JSON.stringify("+custom.Script+")")=="true" &&
                    File.ReadAllText(file)=="0,30,0,1,0", "Changes reach the preview before disk");
                await CaptureSettings(dialog);
                dialog.AcceptButton.PerformClick();
                Check(dialog.DialogResult==DialogResult.OK && File.ReadAllText(file)=="4,45,2,0,1" &&
                      SaverSettings.Load(folder).Script==custom.Script && !File.Exists(Path.Combine(folder,IslandRecord.Name)),
                      "Only Save writes the settings. The temporary island leaves no memories");
            }
            using(var dialog=new OffscreenSettings(profile,html))
            {
                dialog.Show();
                Check(dialog.Selection.Script==custom.Script,"Reopening the settings dialog restores all five choices");
                ((Button)dialog.Controls[0].Controls["defaults"]).PerformClick();
                dialog.CancelButton.PerformClick();
                Check(dialog.DialogResult==DialogResult.Cancel && dialog.Selection.Script==initial.Script &&
                      SaverSettings.Load(folder).Script==custom.Script, "Cancel leaves saved choices intact after reset");
            }

            using(var owner=new Form())
            using(var sample=new Surface(owner.Handle,new Rectangle(0,0,320,180),false))
            {
                bool failed=false;
                sample.Show();
                const string script="<script>window.got=window.islandSettings;window.islandReady=true;</script>";
                await sample.LoadPage(env,Encoding.UTF8.GetBytes(script),()=>{ failed=true; },null,SaverSettings.Load(folder));
                await WaitFor(()=>failed || sample.Ready);
                Check(!failed && await sample.Web.ExecuteScriptAsync(
                    "JSON.stringify(window.got)===JSON.stringify("+custom.Script+") && window.islandPreview===undefined")=="true",
                    "Windows playback receives saved choices before the first script, without the preview hook");
            }
        }

        static async Task Run(Form owner)
        {
            TestArguments();
            var env = await LocalPage.Create(Path.Combine(Root,"profile"));
            Console.WriteLine("WebView2 Runtime " + env.BrowserVersionString);
            await TestPage(env, owner, Encoding.UTF8.GetBytes(Stub), "stub", true);
            await TestReadiness(env, owner);
            string path = Path.Combine(Root,"..","dist","Kohakus-Island.html");
            byte[] html = File.ReadAllBytes(path);
            Console.WriteLine("Kohakus-Island.html, bytes " + html.Length);
            await TestPage(env, owner, html, "saver", false);
            owner.ClientSize = new Size(224, 126);
            await TestPage(env, owner, html, "mini", false);
            await TestPair(env, owner, html);
            await TestMemory(env,owner,html);
            await TestSettings(env,path);
            await TestExecutable(html);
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
