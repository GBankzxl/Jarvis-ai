import { useState, type ReactNode } from "react";
import {
  Activity, Bell, CalendarDays, ChartNoAxesCombined, CheckCircle2, Cloud,
  GraduationCap, Home, Mic, Monitor, NotebookText, Search, Send, Settings,
  ShieldCheck, Smartphone, SquareCheck, StopCircle, UserRound, Waves
} from "lucide-react";

type Market = "NQ" | "ES" | "QQQ";
const symbols: Record<Market, string> = {
  NQ: "CME_MINI:NQ1!", ES: "CME_MINI:ES1!", QQQ: "NASDAQ:QQQ"
};
const menu = [
  ["Home", Home], ["Markets", ChartNoAxesCombined], ["Calendar", CalendarDays],
  ["Tasks", SquareCheck], ["Business", Activity], ["School", GraduationCap],
  ["iCloud", Cloud], ["Automation", Settings], ["Settings", Settings]
] as const;
const initialTasks = [
  "Finish Pharmacology assignment", "Study for HESI Exam",
  "Update Hollow Point website", "Review trading journal",
  "Plan next week's schedule"
];

function Chart({ symbol, compact = false }: { symbol: Market; compact?: boolean }) {
  const src = "https://www.tradingview.com/widgetembed/?symbol=" +
    encodeURIComponent(symbols[symbol]) +
    "&interval=15&hidesidetoolbar=1&symboledit=0&saveimage=0&toolbarbg=%230b1421&theme=dark&style=1&timezone=America%2FChicago&withdateranges=1&hideideas=1&locale=en";
  return <iframe className={compact ? "tv-frame compact" : "tv-frame"} src={src} title={symbol + " TradingView chart"} loading="lazy" />;
}

export default function App() {
  const [section, setSection] = useState("Home");
  const [market, setMarket] = useState<Market>("NQ");
  const [tasks, setTasks] = useState(initialTasks.map((label, id) => ({ id, label, done: false })));
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState("JARVIS is online. Connect your services to activate your assistant.");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [listening, setListening] = useState(false);

  function voice() {
    const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Recognition) { setMessage("Voice input is not available in this browser. Use the command field."); return; }
    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event: any) => setCommand(event.results[0][0].transcript);
    recognition.onerror = () => setMessage("Microphone permission is unavailable.");
    recognition.start();
  }
  function send() {
    if (!command.trim()) return;
    setMessage("Command captured. Groq connection is the next backend integration.");
    setCommand("");
  }

  return <div className="shell">
    <aside className={mobileMenu ? "sidebar open" : "sidebar"}>
      <div className="brand"><div className="brand-orb"><Waves size={20}/></div><div><b>JARVIS</b><small>Personal AI Assistant</small></div></div>
      <nav>{menu.map(([name, Icon]) => <button key={name} className={section === name ? "nav active" : "nav"} onClick={() => {setSection(name);setMobileMenu(false);}}><Icon size={18}/><span>{name}</span></button>)}</nav>
      <div className="system"><b>SYSTEM STATUS</b><p><i className="green"/> All Systems Online</p><p><i className="amber"/> Cloudflare Not Connected</p><p><i className="amber"/> Groq AI Not Connected</p><p><i className="amber"/> Fish Audio Not Connected</p></div>
      <div className="hp-brand"><strong>HP</strong><span><b>Hollow Point Digital</b><small>Grow. Automate. Scale.</small></span></div>
    </aside>

    <main className="main">
      <header className="top">
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>☰</button>
        <div className="time"><strong>9:41 <small>AM</small></strong><span>Monday, April 28, 2025<br/>Week 17 · 87°F ☀️</span></div>
        <div className="top-right"><label className="search"><Search size={15}/><input placeholder="Search anything..."/></label><button className="round" onClick={voice}><Mic size={17}/></button><button className="round notify"><Bell size={17}/><i>3</i></button><button className="round"><UserRound size={17}/></button></div>
      </header>

      <div className="dashboard">
        <section className="hero">
          <div className="greeting"><h1>Good Morning,<br/>Let's make today <em>exceptional.</em></h1></div>
          <div className={listening ? "orb listening" : "orb"}><div className="orb-ring"><div className="orb-center"><b>J.A.R.V.I.S.</b></div></div><div className="wave left">{Array.from({length:17},(_,i)=><i key={i}/>)}</div><div className="wave right">{Array.from({length:17},(_,i)=><i key={i}/>)}</div></div>
          <div className="ask"><button onClick={voice}><Waves size={22}/></button><input value={command} onChange={e=>setCommand(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask me anything..."/><button className="send" onClick={send}><Send size={16}/></button></div>
          <small className="assistant-message">{message}</small>
        </section>

        <section className="panel calendar">
          <PanelTitle icon={<CalendarDays/>} title="Calendar" action="View All" onClick={()=>setSection("Calendar")}/>
          <b className="subhead">Today · Mon, Apr 28</b>
          {[["9:00 AM","Nursing Pharmacology","violet"],["11:00 AM","Study for HESI","blue"],["2:00 PM","Gym","green"],["7:00 PM","Fraternity Event","orange"]].map(([time,label,color])=><div className="event" key={time}><time>{time}</time><i className={color}/><span>{label}</span></div>)}
        </section>

        <section className="panel markets">
          <PanelTitle icon={<Activity/>} title="Markets" action="View Charts" onClick={()=>setSection("Markets")}/>
          <div className="tabs">{(["NQ","ES","QQQ"] as Market[]).map(m=><button className={market===m?"chosen":""} key={m} onClick={()=>setMarket(m)}>{m}</button>)}</div>
          <div className="main-chart"><Chart symbol={market}/></div>
          <div className="market-foot"><span>Live chart · TradingView</span><span>NQ / ES / QQQ</span></div>
        </section>

        <section className="panel business">
          <PanelTitle icon={<Activity/>} title="Business Intelligence" action="View Website" onClick={()=>window.open("https://hollowpointdigital.netlify.app/","_blank","noopener,noreferrer")}/>
          <div className="business-name"><strong>HP</strong><span><b>Hollow Point Digital</b><small>Digital Marketing Agency</small></span><label>Website linked ↗</label></div>
          <div className="metrics"><div><small>Website Traffic</small><b>Connect analytics</b></div><div><small>Leads</small><b>Connect CRM</b></div><div><small>Conversion Rate</small><b>Awaiting data</b></div></div>
          <div className="insight"><span>☼</span><p><b>JARVIS Insights:</b><br/>Analyze landing pages, search visibility and lead flow to find practical ways to grow the company.</p></div>
        </section>

        <section className="panel tasks">
          <PanelTitle icon={<SquareCheck/>} title="Tasks" action="View All" onClick={()=>setSection("Tasks")}/>
          {tasks.map(t=><button className={t.done?"task done":"task"} key={t.id} onClick={()=>setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x))}><span>{t.done?<CheckCircle2 size={19}/>:<i/>}</span>{t.label}</button>)}
        </section>

        <section className="panel school">
          <PanelTitle icon={<GraduationCap/>} title="School Center" action="View Details" onClick={()=>setSection("School")}/>
          <div className="school-main"><div className="progress"><b>—</b><small>Progress</small></div><div><small>Next Exam</small><h3>Connect course calendar</h3><p>Exam dates and HESI preparation</p></div></div>
          <div className="school-bottom"><span>Assignments <b>Awaiting setup</b></span><span>Study Hours Today <b>Not connected</b></span></div>
        </section>

        <section className="panel trading">
          <PanelTitle icon={<ChartNoAxesCombined/>} title="Trading Dashboard" action="View Advanced" onClick={()=>setSection("Markets")}/>
          <div className="three-charts">{(["NQ","ES","QQQ"] as Market[]).map(m=><div key={m}><b>{m}</b><Chart symbol={m} compact/></div>)}</div>
        </section>

        <section className="panel icloud">
          <PanelTitle icon={<Cloud/>} title="iCloud" action="Connect" onClick={()=>setSection("iCloud")}/>
          <small className="subhead">Connected Devices · setup required</small>
          <div className="devices"><Device icon={<Smartphone/>} name="iPhone"/><Device icon={<Smartphone/>} name="iPad"/><Device icon={<Monitor/>} name="Mac"/></div>
          <div className="services"><span>Calendar</span><span>Notes</span><span>Reminders</span><span>Drive</span><span>Photos</span></div>
        </section>

        <section className="panel automation">
          <PanelTitle icon={<Settings/>} title="Automation" action="Manage" onClick={()=>setSection("Automation")}/>
          {["Monitor website performance","Track market alerts","Organize files","Sync calendar & tasks"].map(s=><div className="automation-item" key={s}><CheckCircle2 size={15}/>{s}</div>)}
          <button className="stop" onClick={()=>setMessage("Emergency stop requested. No automations are active in this prototype.")}><StopCircle size={15}/> Stop All</button>
        </section>
      </div>
      <footer>JARVIS PERSONAL AI <span>Interface prototype · Connect integrations to activate live features</span></footer>
    </main>
  </div>;
}

function PanelTitle({icon,title,action,onClick}:{icon:ReactNode;title:string;action:string;onClick:()=>void}) {
  return <div className="panel-title"><div>{icon}<b>{title}</b></div><button onClick={onClick}>{action} →</button></div>;
}
function Device({icon,name}:{icon:ReactNode;name:string}) {
  return <div className="device">{icon}<b>{name}</b><small>Setup needed</small></div>;
}