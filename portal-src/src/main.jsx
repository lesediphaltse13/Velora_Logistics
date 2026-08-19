import React, {useMemo, useState} from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutDashboard, Truck, PackageSearch, FileText, Receipt, Bell, Search, MapPin, Clock3, CheckCircle2, AlertTriangle, Warehouse, BarChart3, Users, Settings, ArrowUpRight, ChevronRight, Box, LogOut, Menu, X } from 'lucide-react';
import './styles.css';

const shipments=[
 {id:'VL-402981',route:'Johannesburg → Durban',customer:'Kopano Build Group',status:'In transit',eta:'20 Aug · 08:30',progress:68,vehicle:'VL 214 GP',priority:'Normal'},
 {id:'VL-402976',route:'Pretoria → Cape Town',customer:'Mokoena Retail',status:'At cross-dock',eta:'21 Aug · 14:00',progress:47,vehicle:'VL 102 GP',priority:'Normal'},
 {id:'VL-402965',route:'Durban → Johannesburg',customer:'Aurum Industrial',status:'Exception',eta:'Review required',progress:54,vehicle:'VL 088 KZN',priority:'Action'},
 {id:'VL-402951',route:'Johannesburg → Gaborone',customer:'Tshiamo Mining',status:'Border clearance',eta:'20 Aug · 17:20',progress:73,vehicle:'VL 377 GP',priority:'Normal'},
 {id:'VL-402944',route:'Midrand → Polokwane',customer:'Northline Foods',status:'Delivered',eta:'Delivered 16:12',progress:100,vehicle:'VL 121 GP',priority:'Complete'}
];
const nav=[['Overview',LayoutDashboard],['Shipments',Truck],['Warehouse',Warehouse],['Quotes & bookings',PackageSearch],['Documents',FileText],['Invoices',Receipt],['Reports',BarChart3],['Users',Users]];

function App(){
 const [active,setActive]=useState('Overview'); const [query,setQuery]=useState(''); const [menu,setMenu]=useState(false);
 const filtered=useMemo(()=>shipments.filter(s=>Object.values(s).join(' ').toLowerCase().includes(query.toLowerCase())),[query]);
 return <div className="app-shell">
  <aside className={menu?'sidebar open':'sidebar'}>
   <div className="logo"><span>V</span><div><b>VELORA</b><small>CLIENT PORTAL</small></div><button className="mobile-close" onClick={()=>setMenu(false)}><X size={20}/></button></div>
   <div className="account"><small>ORGANISATION</small><strong>Kopano Build Group</strong><span>Enterprise account · ZA</span></div>
   <nav>{nav.map(([label,Icon])=><button key={label} className={active===label?'active':''} onClick={()=>{setActive(label);setMenu(false)}}><Icon size={18}/><span>{label}</span>{label==='Shipments'&&<em>5</em>}</button>)}</nav>
   <div className="side-bottom"><button><Settings size={18}/>Settings</button><a href="../public-site/index.html"><LogOut size={18}/>Back to website</a></div>
  </aside>
  <main className="portal-main">
   <header><button className="mobile-menu" onClick={()=>setMenu(true)}><Menu/></button><div><p className="kicker">WEDNESDAY · 19 AUGUST 2026</p><h1>{active}</h1></div><div className="header-tools"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search shipment, customer or route"/></div><button className="icon-btn"><Bell size={18}/><i></i></button><div className="profile"><span>LP</span><div><b>Lesedi Phalatse</b><small>Account admin</small></div></div></div></header>
   {active==='Overview'?<Overview filtered={filtered}/>:<Module active={active}/>} 
  </main>
 </div>
}

function Overview({filtered}){return <div className="content">
 <section className="welcome"><div><p className="kicker light">GOOD AFTERNOON</p><h2>Your network is moving.<br/><em>Three shipments need attention.</em></h2><p>A single view of active freight, warehouse activity, commercial documents and operational exceptions.</p></div><div className="network-pulse"><span>NETWORK HEALTH</span><strong>96.8%</strong><small>Within planned service</small><div className="pulsebar"><i style={{width:'96.8%'}}></i></div></div></section>
 <section className="metrics">
  <Metric label="Active shipments" value="24" detail="8 arriving in 24h" icon={Truck}/>
  <Metric label="On-time performance" value="98.4%" detail="30-day rolling" icon={CheckCircle2}/>
  <Metric label="Open exceptions" value="3" detail="1 requires action" icon={AlertTriangle}/>
  <Metric label="Warehouse orders" value="118" detail="27 dispatching today" icon={Box}/>
 </section>
 <section className="layout-grid"><div className="panel shipments"><div className="panel-head"><div><p className="kicker">LIVE OPERATIONS</p><h3>Current shipments</h3></div><button>View all <ArrowUpRight size={15}/></button></div>
  <div className="table-wrap"><table><thead><tr><th>Shipment</th><th>Route / customer</th><th>Status</th><th>ETA</th><th>Progress</th></tr></thead><tbody>{filtered.map(s=><tr key={s.id}><td><strong>{s.id}</strong><small>{s.vehicle}</small></td><td><strong>{s.route}</strong><small>{s.customer}</small></td><td><span className={'status '+slug(s.status)}>{s.status}</span></td><td>{s.eta}</td><td><div className="progress"><i style={{width:s.progress+'%'}}></i></div><small>{s.progress}%</small></td></tr>)}</tbody></table></div>
 </div><div className="right-stack">
  <div className="panel action-panel"><div className="panel-head"><div><p className="kicker">ACTION CENTRE</p><h3>Needs attention</h3></div><span className="count">3</span></div><Action title="VL-402965 · Route delay" copy="N3 incident has affected arrival. Revised ETA pending operations review."/><Action title="2 customs documents missing" copy="Commercial invoice and packing list required for Gaborone movement."/><Action title="Invoice query · INV-11829" copy="Finance team responded 18 minutes ago."/></div>
  <div className="panel warehouse-card"><p className="kicker">WAREHOUSE · MIDRAND</p><div className="wh-row"><div><strong>4,820</strong><small>Pallet positions used</small></div><div><strong>78%</strong><small>Capacity utilisation</small></div></div><div className="capacity"><i style={{width:'78%'}}></i></div><a href="#">Open warehouse view <ChevronRight size={15}/></a></div>
 </div></section>
 <section className="bottom-grid"><div className="panel"><div className="panel-head"><div><p className="kicker">MOVEMENT PROFILE</p><h3>This month</h3></div><span className="period">AUG 2026</span></div><div className="bars">{[52,69,61,78,84,72,92,88,95,74,82,90].map((v,i)=><div key={i}><i style={{height:v+'%'}}></i><small>{i+1}</small></div>)}</div><div className="bar-legend"><span><i></i>Delivered freight volume</span><strong>1,284 loads</strong></div></div>
 <div className="panel"><div className="panel-head"><div><p className="kicker">RECENT DOCUMENTS</p><h3>Ready for you</h3></div></div><Doc type="POD" title="Proof of delivery · VL-402944" meta="Added today · 16:18"/><Doc type="INV" title="Invoice · INV-11842" meta="R 48,620.00 · Due 30 Aug"/><Doc type="QTE" title="Quote · Q-8821" meta="Johannesburg → Windhoek"/></div>
 </section>
 </div>}
function Metric({label,value,detail,icon:Icon}){return <article className="metric"><div className="metric-icon"><Icon size={18}/></div><p>{label}</p><strong>{value}</strong><small>{detail}</small></article>}
function Action({title,copy}){return <div className="action"><span></span><div><strong>{title}</strong><p>{copy}</p></div><ChevronRight size={18}/></div>}
function Doc({type,title,meta}){return <div className="doc"><span>{type}</span><div><strong>{title}</strong><small>{meta}</small></div><button><ArrowUpRight size={16}/></button></div>}
function Module({active}){return <div className="content"><section className="module-hero"><div><p className="kicker light">VELORA WORKSPACE</p><h2>{active}</h2><p>This module is structured and ready to connect to your live TMS, WMS, CRM or ERP data source. The current build demonstrates the information architecture and interaction model without pretending demo data is live operational data.</p></div></section><section className="module-grid"><div className="panel"><p className="kicker">READY FOR INTEGRATION</p><h3>{active} workspace</h3><p className="muted">Connect authenticated APIs here for role-based customer data, workflows, downloads, approvals and audit history.</p><button className="primary">Configure module</button></div><div className="panel"><p className="kicker">DESIGN PRINCIPLE</p><h3>One operational record.</h3><p className="muted">Shipment milestones, documents, quotes, invoices and exceptions should resolve to the same customer account and shipment identity.</p></div></section></div>}
function slug(s){return s.toLowerCase().replaceAll(' ','-')}

createRoot(document.getElementById('root')).render(<App/>);
