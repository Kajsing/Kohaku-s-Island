using System;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;

namespace Raeveoen
{
    // Five integers on disk. Never interpolate text from the file into a document.
    sealed class SaverSettings
    {
        internal const string Name = "settings-10.txt";
        static readonly string[] Seasons = { "auto", "spring", "summer", "autumn", "winter" };
        static readonly string[] Paces = { "quiet", "normal", "lively" };
        static readonly CultureInfo Inv = CultureInfo.InvariantCulture;
        internal readonly int Season, Size, Light, Pace;
        internal readonly bool Eco;

        internal SaverSettings(int season=0, int size=30, int light=0, int pace=1, bool eco=false)
        {
            if (season<0 || season>=Seasons.Length || size<20 || size>100 || size%5!=0 ||
                light<0 || light>3 || pace<0 || pace>=Paces.Length)
                throw new ArgumentOutOfRangeException();
            Season=season; Size=size; Light=light; Pace=pace; Eco=eco;
        }

        internal string Script
        {
            get
            {
                return string.Format(Inv, "{{season:'{0}',size:{1},light:{2},pace:'{3}',eco:{4}}}",
                    Seasons[Season], Size, Light, Paces[Pace], Eco ? "true" : "false");
            }
        }

        internal static SaverSettings Load(string folder)
        {
            try
            {
                var file = new FileInfo(Path.Combine(folder, Name));
                if (file.Exists && file.Length<=32)
                {
                    var fields = File.ReadAllText(file.FullName).Split(',');
                    var values = new int[5];
                    if (fields.Length != values.Length) return new SaverSettings();
                    for (int i=0; i<values.Length; i++)
                        if (!int.TryParse(fields[i], NumberStyles.None, Inv, out values[i]))
                            return new SaverSettings();
                    if (values[4]<=1)
                        return new SaverSettings(values[0],values[1],values[2],values[3],values[4]==1);
                }
            }
            catch (Exception) { } // Missing, unreadable or out of range. Keep the file intact.
            return new SaverSettings();
        }

        internal bool Save(string folder)
        {
            string temp = null;
            try
            {
                Directory.CreateDirectory(folder);
                var file = Path.Combine(folder, Name);
                var raw = string.Format(Inv,"{0},{1},{2},{3},{4}",Season,Size,Light,Pace,Eco?1:0);
                temp = Path.Combine(folder, Path.GetRandomFileName());
                File.WriteAllText(temp, raw);
                if (File.Exists(file)) File.Replace(temp, file, null);
                else File.Move(temp, file);
                return true;
            }
            catch (Exception)
            {
                if (temp!=null) try { File.Delete(temp); } catch (Exception) { }
                return false;
            }
        }
    }

    class SettingsDialog : Form
    {
        sealed class ParentWindow : IWin32Window
        {
            public IntPtr Handle { get; private set; }
            internal ParentWindow(IntPtr hwnd) { Handle=hwnd; }
        }
        [DllImport("user32.dll")] static extern bool IsWindow(IntPtr hwnd);

        readonly string folder, profile, page;
        readonly Panel sheet = new Panel { Dock=DockStyle.Fill };
        readonly PictureBox portrait = new PictureBox { SizeMode=PictureBoxSizeMode.Zoom };
        readonly Label title = Caption("Kohaku’s Island");
        readonly Label subtitle = Caption("The Fourth Cup   ·   Screensaver settings");
        readonly Panel preview = new Panel { BackColor=Color.FromArgb(21,49,65) };
        readonly Label previewMessage = Caption("Opening the island…");
        readonly Label note = Caption("This silent preview uses a temporary island.");
        readonly Label[] labels = { Caption("Season"), Caption("Character size"), Caption("Lighting"), Caption("Island Life") };
        readonly ComboBox[] choices = new ComboBox[4];
        readonly CheckBox eco = new CheckBox { Text="Energy saver", AutoSize=false };
        readonly Label hint = Caption("Use a smaller canvas at 20 frames per second.");
        readonly Panel line = new Panel { BackColor=Color.FromArgb(215,218,206) };
        readonly Button defaults = new Button { Name="defaults", Text="Use defaults" };
        readonly Button cancel = new Button { Text="Cancel", DialogResult=DialogResult.Cancel };
        readonly Button save = new Button { Text="Save" };
        readonly Label error = Caption("");
        bool changing, closed;
        internal Surface Sample { get; private set; }

        static Label Caption(string text)
        {
            return new Label { Text=text, AutoSize=false, UseMnemonic=false,
                               TextAlign=ContentAlignment.MiddleLeft };
        }

        internal SettingsDialog(string userProfile, string htmlPath)
        {
            profile=userProfile;
            folder=Path.GetDirectoryName(profile);
            page=htmlPath;
            SuspendLayout();
            Text="Kohaku’s Island 1.0   ·   Settings";
            Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            using(var file=typeof(SettingsDialog).Assembly.GetManifestResourceStream("avatar.png"))
            using(var avatar=Image.FromStream(file))
                portrait.Image=new Bitmap(avatar);
            AutoScaleMode=AutoScaleMode.None;
            AutoScroll=true;
            AutoScrollMinSize=new Size(Px(694),Px(420));
            MaximizeBox=true;
            MinimizeBox=false;
            SizeGripStyle=SizeGripStyle.Show;
            StartPosition=FormStartPosition.CenterScreen;
            BackColor=Color.FromArgb(252,249,241);
            ForeColor=Color.FromArgb(26,64,76);
            Font=new Font("Segoe UI", 10f);
            title.Font=new Font(Font.FontFamily,18f,FontStyle.Bold);
            subtitle.ForeColor=note.ForeColor=hint.ForeColor=Color.FromArgb(66,98,105);
            hint.Font=note.Font=new Font(Font.FontFamily,9f);
            previewMessage.TextAlign=ContentAlignment.MiddleCenter;
            previewMessage.Dock=DockStyle.Fill;
            previewMessage.ForeColor=Color.White;
            preview.Controls.Add(previewMessage);
            error.ForeColor=Color.Maroon;
            var sizes=new string[17];
            for(int i=0;i<sizes.Length;i++) sizes[i]=(20+5*i).ToString(CultureInfo.InvariantCulture)+"%";
            var values = new[] {
                new[] { "Local calendar", "Spring", "Summer", "Autumn", "Winter" },
                sizes,
                new[] { "Day and night", "Day", "Sunset", "Night" },
                new[] { "More pauses", "Balanced", "More stories" }
            };
            for(int i=0;i<choices.Length;i++)
            {
                var box=choices[i]=new ComboBox { Name="option"+i, AccessibleName=labels[i].Text,
                    DropDownStyle=ComboBoxStyle.DropDownList, TabIndex=i, MaxDropDownItems=17 };
                box.Items.AddRange(values[i]);
                box.SelectedIndexChanged+=Changed;
                sheet.Controls.Add(labels[i]);
                sheet.Controls.Add(box);
            }
            eco.CheckedChanged+=Changed;
            eco.TabIndex=4;
            defaults.TabIndex=5;
            cancel.TabIndex=6;
            save.TabIndex=7;
            foreach (var b in new[]{defaults,cancel,save})
            {
                b.FlatStyle=FlatStyle.Flat;
                b.FlatAppearance.BorderColor=Color.FromArgb(162,185,184);
                b.BackColor=Color.White;
            }
            save.FlatAppearance.BorderColor=save.BackColor=Color.FromArgb(20,101,103);
            save.ForeColor=Color.White;
            defaults.Click+=delegate { SelectSettings(new SaverSettings()); };
            save.Click+=delegate { SaveChanges(); };
            CancelButton=cancel;
            AcceptButton=save;
            sheet.Controls.AddRange(new Control[]{portrait,title,subtitle,preview,note,line,eco,hint,defaults,error,cancel,save});
            Controls.Add(sheet);
            SelectSettings(SaverSettings.Load(folder));
            var area=Screen.FromPoint(Cursor.Position).WorkingArea;
            ClientSize=new Size(Math.Min(Px(826),area.Width-Px(36)),Math.Min(Px(430),area.Height-Px(72)));
            MinimumSize=new Size(Math.Min(Px(540),Width),Math.Min(Px(330),Height));
            ResumeLayout(true);
        }

        internal void Open(IntPtr owner)
        {
            if (owner!=IntPtr.Zero && IsWindow(owner))
            {
                StartPosition=FormStartPosition.CenterParent;
                ShowDialog(new ParentWindow(owner));
            }
            else ShowDialog();
        }

        int Px(int units) { return (int)Math.Round(units*DeviceDpi/96.0); }

        protected override void OnDpiChanged(DpiChangedEventArgs e)
        {
            base.OnDpiChanged(e);
            AutoScrollMinSize=new Size(Px(694),Px(420));
            PerformLayout();
        }

        protected override void OnLayout(LayoutEventArgs e)
        {
            base.OnLayout(e);
            if(sheet==null || sheet.Parent==null || IsDisposed) return;
            int w=sheet.ClientSize.Width, h=sheet.ClientSize.Height;
            int pad=Px(24), x=w-pad-Px(290), left=x-2*pad;
            int top=Px(93), bottom=h-Px(72);
            portrait.SetBounds(pad,Px(17),Px(56),Px(56));
            title.SetBounds(Px(94),Px(11),w-Px(108),Px(38));
            subtitle.SetBounds(Px(96),Px(47),w-Px(110),Px(24));
            int pw=Math.Min(left,(bottom-top-Px(38))*16/9), ph=pw*9/16;
            int py=top+Math.Max(0,(bottom-top-Px(38)-ph)/2);
            preview.SetBounds(pad+(left-pw)/2,py,pw,ph);
            note.SetBounds(preview.Left,preview.Bottom+Px(4),left,Px(26));
            int row=top+Math.Max(0,(bottom-top-Px(257))/2);
            for (int i=0;i<choices.Length;i++)
            {
                int y=row+i*Px(43);
                labels[i].SetBounds(x,y,Px(104),choices[i].Height);
                choices[i].SetBounds(x+Px(108),y,Px(182),choices[i].Height);
            }
            eco.SetBounds(x,row+Px(172),Px(290),Px(28));
            hint.SetBounds(x,row+Px(202),Px(290),Px(42));
            line.SetBounds(pad,bottom,w-2*pad,Px(1));
            defaults.SetBounds(pad,bottom+Px(16),Px(124),Px(38));
            error.SetBounds(defaults.Right+Px(12),bottom+Px(9),w-Px(404),Px(50));
            cancel.SetBounds(w-pad-Px(216),bottom+Px(16),Px(101),Px(38));
            save.SetBounds(w-pad-Px(104),bottom+Px(16),Px(104),Px(38));
            if (Sample!=null && !Sample.IsDisposed) Sample.Bounds=preview.ClientRectangle;
        }

        internal SaverSettings Selection
        {
            get
            {
                return new SaverSettings(choices[0].SelectedIndex,20+choices[1].SelectedIndex*5,
                    choices[2].SelectedIndex,choices[3].SelectedIndex,eco.Checked);
            }
        }

        void SaveChanges()
        {
            if (Selection.Save(folder)) DialogResult=DialogResult.OK;
            else error.Text="Couldn’t save. Check folder permissions.";
        }

        internal void SelectSettings(SaverSettings value)
        {
            changing=true;
            choices[0].SelectedIndex=value.Season;
            choices[1].SelectedIndex=(value.Size-20)/5;
            choices[2].SelectedIndex=value.Light;
            choices[3].SelectedIndex=value.Pace;
            eco.Checked=value.Eco;
            changing=false;
            Changed(this,EventArgs.Empty);
        }

        void PreviewUnavailable()
        {
            if (closed || IsDisposed) return;
            if (Sample!=null && !Sample.IsDisposed) Sample.Hide();
            previewMessage.Show();
            previewMessage.Text="Preview unavailable.\r\nYou can still save your settings.";
        }

        async void Changed(object sender,EventArgs args)
        {
            if(changing || Sample==null || !Sample.Ready || closed || Sample.IsDisposed) return;
            try
            {
                string script="location.href==='" + LocalPage.Url + "' && (window.islandPreview(" +
                              Selection.Script + "),true)";
                if (await Sample.Web.ExecuteScriptAsync(script)!="true") PreviewUnavailable();
            }
            catch(Exception) { PreviewUnavailable(); }
        }

        protected override async void OnShown(EventArgs args)
        {
            base.OnShown(args);
            await StartPreview(null);
        }

        internal async Task StartPreview(CoreWebView2Environment environment)
        {
            try
            {
                var env=environment ?? await LocalPage.Create(profile);
                if(closed || IsDisposed) return;
                byte[] html=File.ReadAllBytes(page);
                previewMessage.Hide();
                Sample=new Surface(preview.Handle,preview.ClientRectangle,false);
                Sample.Show();
                await Sample.LoadPage(env,html,PreviewUnavailable,null,Selection,true);
                for (int i=0; i<200 && !closed && !Sample.Ready; i++) await Task.Delay(100);
                if (!Sample.Ready) PreviewUnavailable();
                else Changed(this,EventArgs.Empty);
            }
            catch(Exception) { PreviewUnavailable(); }
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing && !closed)
            {
                closed=true;
                if(Sample!=null) Sample.Dispose();
                if(portrait.Image!=null) portrait.Image.Dispose();
            }
            base.Dispose(disposing);
        }
    }
}
