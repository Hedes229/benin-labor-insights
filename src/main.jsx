import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Activity, ArrowUpRight, BriefcaseBusiness, Building2, BarChart3, ChevronRight, CircleHelp, Download, FileText, Globe2, GraduationCap, LayoutDashboard, MapPinned, Menu, Search, ShieldCheck, Users, X } from 'lucide-react';
import { meta, national2025, regional2018, sources } from './data/labor';
import './style.css';

const fmt = (n, digits=0) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
const COLORS = ['#d8a84e', '#56c4a8', '#7e9be8'];
const nav = [
  ['Vue d’ensemble', LayoutDashboard], ['Jeunes & genre', Users], ['Secteurs d’activité', BriefcaseBusiness],
  ['Territoires', MapPinned], ['Sources & méthode', FileText],
];

function App() {
  const [page, setPage] = useState('Vue d’ensemble');
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState('');
  const [yearRange, setYearRange] = useState('2015–2025');
  const [selectedDepartment, setSelectedDepartment] = useState('Tous les départements');
  const [showMethod, setShowMethod] = useState(false);
  const filteredDepartments = useMemo(() => regional2018.filter(d => d.department.toLowerCase().includes(query.toLowerCase())), [query]);
  const exportCsv = () => {
    const rows = [['Département','Année','Taux de chômage BIT (%)','Sous-emploi lié au temps de travail + chômage (%)','Sous-utilisation de la main-d’œuvre (%)'], ...regional2018.map(d => [d.department,2018,d.unemployment,d.underemployment_plus_unemployment,d.labor_underutilization])];
    const csv = '\uFEFF' + rows.map(r => r.join(';')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})); a.download = 'benin-marche-travail-eri-esi-2018.csv'; a.click(); URL.revokeObjectURL(a.href);
  };
  const pageContent = () => {
    if (page === 'Jeunes & genre') return <Youth />;
    if (page === 'Secteurs d’activité') return <Sectors yearRange={yearRange} setYearRange={setYearRange} />;
    if (page === 'Territoires') return <Territories query={query} setQuery={setQuery} selected={selectedDepartment} setSelected={setSelectedDepartment} filtered={filteredDepartments} />;
    if (page === 'Sources & méthode') return <Sources showMethod={showMethod} setShowMethod={setShowMethod} />;
    return <Overview setPage={setPage} />;
  };
  return <div className="shell">
    <aside className={`sidebar ${mobile?'open':''}`}>
      <div className="brand"><div className="brand-mark"><Activity size={21}/></div><div><strong>BENIN <span>LABOR</span></strong><small>DATA INSIGHTS / OBSERVATOIRE</small></div><button className="close-mobile" onClick={()=>setMobile(false)}><X/></button></div>
      <div className="nav-label">ESPACE D’ANALYSE</div>
      <nav>{nav.map(([label, Icon])=><button key={label} className={`nav-link ${page===label?'active':''}`} onClick={()=>{setPage(label);setMobile(false)}}><Icon size={17}/><span>{label}</span>{page===label&&<ChevronRight size={15} className="nav-arrow"/>}</button>)}</nav>
      <div className="sidebar-foot"><div className="source-state"><span className="dot"/><div><b>Sources documentées</b><small>INStaD · BIT · Banque mondiale</small></div></div><div className="profile"><div className="avatar">HC</div><div><b>Projet portfolio</b><small>Édition indépendante · Bénin</small></div></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="breadcrumb">Observatoire national <span>/</span> {page}</div><div className="top-right"><span className="demo-pill"><i/> DONNÉES DOCUMENTÉES</span><span className="top-date">Mise à jour du prototype · {meta.updated}</span></div></header>
      <div className="content">
        <div className="hero-head"><div><div className="eyebrow">OBSERVATOIRE DU MARCHÉ DU TRAVAIL · BÉNIN</div><h1>{page}</h1><p>Comprendre l’emploi, les compétences et les dynamiques territoriales à partir de sources statistiques documentées.</p></div><div className="hero-actions"><button className="btn btn-ghost" onClick={exportCsv}><Download size={15}/> Exporter ERI-ESI</button><button className="btn btn-gold" onClick={()=>setPage('Sources & méthode')}><ShieldCheck size={15}/> Voir les sources</button></div></div>
        <div className="data-banner"><div className="banner-icon"><CircleHelp size={17}/></div><div><b>Deux millésimes, deux usages statistiques</b><p>Les indicateurs nationaux 2025 sont des estimations internationales modélisées (BIT / WDI) reprises dans une synthèse CAPPR. Les comparaisons départementales proviennent de l’enquête nationale ERI-ESI 2018. Ils ne sont pas fusionnés ni présentés comme une même photographie.</p></div><button onClick={()=>setPage('Sources & méthode')}>Méthodologie <ChevronRight size={14}/></button></div>
        {pageContent()}
        <footer><span>BENIN LABOR INSIGHTS <i>·</i> Prototype portfolio indépendant, non affilié à l’État</span><span>Sources : INStaD · BIT · Banque mondiale · CAPPR</span></footer>
      </div>
    </main>
  </div>;
}

function Kpi({label,value,unit,sub,icon:Icon,accent='mint'}) { return <div className="kpi"><div className="kpi-top"><span>{label}</span><span className={`kpi-icon ${accent}`}><Icon size={17}/></span></div><div className="kpi-value">{value}<small>{unit}</small></div><div className="kpi-sub">{sub}</div></div>; }
function Panel({title,subtitle,children,extra}) { return <section className="panel"><div className="panel-head"><div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>{extra}</div>{children}</section>; }
function Overview({setPage}) {
 const n = national2025;
 return <>
  <div className="kpi-grid">
   <Kpi label="Personnes en emploi" value="6,54" unit="M" sub="Estimation 2025 · 15 ans et +" icon={Users} accent="gold"/>
   <Kpi label="Croissance de l’emploi" value="3,1" unit="%" sub="+197 300 personnes sur un an" icon={ArrowUpRight}/>
   <Kpi label="Taux d’activité" value="76,4" unit="%" sub="Population âgée de 15 ans et +" icon={Activity} accent="blue"/>
   <Kpi label="Taux de chômage" value="1,6" unit="%" sub="Estimation modélisée BIT · 2025" icon={BriefcaseBusiness} accent="rose"/>
  </div>
  <div className="grid-main">
   <Panel title="Évolution annuelle de l’emploi" subtitle="Variation annuelle estimée · milliers de personnes · 2016–2025" extra={<span className="tag tag-gold">Série nationale</span>}>
    <div className="chart large"><ResponsiveContainer><BarChart data={n.annual_change} margin={{top:12,right:12,left:-12,bottom:0}}><CartesianGrid strokeDasharray="3 3" stroke="#243647" vertical={false}/><XAxis dataKey="year" tick={{fill:'#8fa2b2',fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:'#8fa2b2',fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={tooltipStyle} formatter={v=>[`${fmt(v,1)} milliers`,'Variation']}/><Bar dataKey="value" radius={[5,5,0,0]}>{n.annual_change.map((d,i)=><Cell key={d.year} fill={d.year==='2025'?'#d8a84e':'#397b79'}/>)}</Bar></BarChart></ResponsiveContainer></div>
    <div className="chart-note">La hausse de 2025 est estimée à 197 300 personnes. Les effectifs sont calculés à partir des séries internationales, pas dénombrés par une enquête exhaustive annuelle.</div>
   </Panel>
   <Panel title="Structure de l’emploi par secteur" subtitle="Part de l’emploi total · 2025" extra={<button className="text-action" onClick={()=>setPage('Secteurs d’activité')}>Explorer <ChevronRight size={13}/></button>}>
    <div className="donut-layout"><div className="donut"><ResponsiveContainer><PieChart><Pie data={n.sectors} dataKey="share" nameKey="name" innerRadius="68%" outerRadius="92%" paddingAngle={3} stroke="none">{n.sectors.map((s,i)=><Cell key={s.name} fill={COLORS[i]}/>)}</Pie><Tooltip contentStyle={tooltipStyle} formatter={v=>[`${fmt(v,1)} %`,'Part']}/></PieChart></ResponsiveContainer><div className="donut-center"><b>100 %</b><small>emploi total</small></div></div><div className="legend-list">{n.sectors.map((s,i)=><div key={s.name}><span><i style={{background:COLORS[i]}}/>{s.name}</span><b>{fmt(s.share,1)}%</b></div>)}</div></div>
    <div className="chart-note">Les services représentent 41,4 % de l’emploi, devant l’agriculture (40,2 %).</div>
   </Panel>
  </div>
  <div className="grid-bottom">
   <Panel title="Le chômage ne raconte pas toute l’histoire" subtitle="Structure de l’emploi et sous-utilisation de la main-d’œuvre">
    <div className="insight"><div className="insight-mark"><BarChart3 size={20}/></div><div><b>78,5 % des personnes en emploi sont à leur compte ou aides familiaux.</b><p>Un faible taux de chômage peut coexister avec une forte présence d’emplois indépendants et familiaux. Il faut donc lire le chômage avec le sous-emploi, la qualité de l’emploi et la protection sociale.</p></div></div>
    <div className="insight-foot">Source : CAPPR, 2025, à partir des WDI / estimations BIT. Interprétation descriptive.</div>
   </Panel>
   <Panel title="Regard territorial" subtitle="Résultats d’enquête par département · 2018" extra={<button className="text-action" onClick={()=>setPage('Territoires')}>Comparer <ChevronRight size={13}/></button>}>
    <div className="territory-highlight"><div><span>Couffo</span><b>25,3 %</b><small>Sous-utilisation de la main-d’œuvre</small></div><div className="highlight-divider"/><div><span>Plateau</span><b>0,5 %</b><small>Taux de chômage BIT</small></div></div>
    <p className="small-muted">Les écarts départementaux illustrent l’intérêt d’aller au-delà du seul taux de chômage. Données ERI-ESI 2018, enquête nationale.</p>
   </Panel>
  </div>
 </>;
}

function Youth() {
 const data = national2025.by_age_sex;
 const youth = [{name:'Jeunes 15–24 ans',hommes:3.2,femmes:2.6},{name:'Adultes 25 ans et +',hommes:1.4,femmes:1.0}];
 return <>
  <div className="kpi-grid three"><Kpi label="Chômage des jeunes" value="2,9" unit="%" sub="15–24 ans · 2025" icon={GraduationCap} accent="gold"/><Kpi label="Chômage des adultes" value="1,2" unit="%" sub="25 ans et plus · 2025" icon={Users}/><Kpi label="Part des femmes dans l’emploi" value="49,5" unit="%" sub="Ensemble des personnes en emploi" icon={Users} accent="blue"/></div>
  <div className="grid-main">
   <Panel title="Taux de chômage par âge et sexe" subtitle="Estimations modélisées BIT · 2025"><div className="chart"><ResponsiveContainer><BarChart data={youth} margin={{top:10,right:10,left:-12,bottom:0}}><CartesianGrid strokeDasharray="3 3" stroke="#243647" vertical={false}/><XAxis dataKey="name" tick={{fill:'#9aabba',fontSize:10}} axisLine={false} tickLine={false}/><YAxis unit="%" tick={{fill:'#9aabba',fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={tooltipStyle} formatter={v=>[`${fmt(v,1)} %`]}/><Bar dataKey="hommes" name="Hommes" fill="#7e9be8" radius={[4,4,0,0]}/><Bar dataKey="femmes" name="Femmes" fill="#d8a84e" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div><div className="legend-inline"><span><i style={{background:'#7e9be8'}}/> Hommes</span><span><i style={{background:'#d8a84e'}}/> Femmes</span></div></Panel>
   <Panel title="Variation de l’emploi en 2025" subtitle="Milliers de personnes supplémentaires"><div className="age-list">{data.map((d,i)=><div className="age-row" key={d.group}><b>{d.group}</b><div className="age-bars"><span>Hommes <strong>+{fmt(d.men_change,1)}k</strong></span><span className="bar-bg"><i style={{width:`${d.men_change/110*100}%`,background:'#7e9be8'}}/></span><span>Femmes <strong>+{fmt(d.women_change,1)}k</strong></span><span className="bar-bg"><i style={{width:`${d.women_change/110*100}%`,background:'#d8a84e'}}/></span></div></div>)}</div></Panel>
  </div>
  <div className="method-callout"><ShieldCheck size={18}/><p><b>Prudence d’interprétation.</b> Le taux de chômage est calculé selon la définition BIT : sans emploi, disponible et en recherche active. Il ne mesure pas à lui seul le sous-emploi, l’informalité ni la précarité.</p></div>
 </>;
}

function Sectors({yearRange,setYearRange}) {
 const rows = yearRange==='2015–2025' ? national2025.sector_trend : national2025.sector_trend.filter(x=>Number(x.year)>=2020);
 return <>
  <div className="kpi-grid three">{national2025.sectors.map((s,i)=><Kpi key={s.name} label={s.name} value={fmt(s.share,1)} unit="%" sub={`${fmt(s.employed_thousands,1)} milliers de personnes`} icon={i===0?Activity:i===1?Building2:BriefcaseBusiness} accent={i===0?'gold':i===1?'blue':'mint'}/>)}</div>
  <Panel title="Transformation de la structure de l’emploi" subtitle="Part de l’emploi total par grand secteur · 2015–2025" extra={<select className="select" value={yearRange} onChange={e=>setYearRange(e.target.value)}><option>2015–2025</option><option>2020–2025</option></select>}>
   <div className="chart extra-tall"><ResponsiveContainer><AreaChart data={rows} margin={{top:10,right:14,left:-12,bottom:0}}><CartesianGrid strokeDasharray="3 3" stroke="#243647" vertical={false}/><XAxis dataKey="year" tick={{fill:'#9aabba',fontSize:11}} axisLine={false} tickLine={false}/><YAxis unit="%" tick={{fill:'#9aabba',fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={tooltipStyle} formatter={v=>[`${fmt(v,1)} %`]}/><Area type="monotone" dataKey="agriculture" name="Agriculture" stroke="#d8a84e" fill="#d8a84e" fillOpacity={.12} strokeWidth={2}/><Area type="monotone" dataKey="industry" name="Industrie" stroke="#7e9be8" fill="#7e9be8" fillOpacity={.12} strokeWidth={2}/><Area type="monotone" dataKey="services" name="Services" stroke="#56c4a8" fill="#56c4a8" fillOpacity={.12} strokeWidth={2}/></AreaChart></ResponsiveContainer></div>
   <div className="chart-note">Les valeurs 2015–2024 sont approximativement lues sur la figure du rapport CAPPR ; elles sont arrondies. Le point 2025 est également publié dans le tableau sectoriel. Pour une exploitation statistique, privilégier l’extraction directe de la série WDI correspondante.</div>
  </Panel>
  <Panel title="Détail des variations sectorielles" subtitle="Variation annuelle 2025"><div className="table-wrap"><table><thead><tr><th>Secteur</th><th>Part de l’emploi</th><th>Effectif estimé</th><th>Variation annuelle</th><th>Variation (%)</th></tr></thead><tbody>{national2025.sectors.map(s=><tr key={s.name}><td><b>{s.name}</b></td><td>{fmt(s.share,1)} %</td><td>{fmt(s.employed_thousands,1)} k</td><td>+{fmt(s.change_thousands,1)} k</td><td className="positive">+{fmt(s.change_pct,1)} %</td></tr>)}</tbody></table></div></Panel>
 </>;
}

function Territories({query,setQuery,selected,setSelected,filtered}) {
 const row = regional2018.find(d=>d.department===selected);
 return <>
  <div className="territory-intro"><div><div className="eyebrow">DÉCOUPAGE DÉPARTEMENTAL</div><h2>Les écarts territoriaux comptent.</h2><p>Explorez les indicateurs issus de l’ERI-ESI 2018. La comparaison est limitée à la période et aux définitions de cette enquête.</p></div><div className="year-stamp">ERI-ESI <b>2018</b></div></div>
  <div className="territory-layout"><Panel title="Comparaison des départements" subtitle="Sous-utilisation de la main-d’œuvre (%)"><div className="chart extra-tall"><ResponsiveContainer><BarChart data={[...regional2018].sort((a,b)=>b.labor_underutilization-a.labor_underutilization)} layout="vertical" margin={{top:0,right:15,left:10,bottom:0}}><CartesianGrid strokeDasharray="3 3" stroke="#243647" horizontal={false}/><XAxis type="number" unit="%" tick={{fill:'#9aabba',fontSize:10}} axisLine={false} tickLine={false}/><YAxis dataKey="department" type="category" width={78} tick={{fill:'#aebdca',fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={tooltipStyle} formatter={v=>[`${fmt(v,1)} %`,'Sous-utilisation']}/><Bar dataKey="labor_underutilization" radius={[0,4,4,0]}>{regional2018.map((d,i)=><Cell key={d.department} fill={d.department===selected?'#d8a84e':'#3e8581'}/>)}</Bar></BarChart></ResponsiveContainer></div></Panel>
  <Panel title="Fiche départementale" subtitle="Sélectionnez un territoire"><select className="select full" value={selected} onChange={e=>setSelected(e.target.value)}><option>Tous les départements</option>{regional2018.map(d=><option key={d.department}>{d.department}</option>)}</select>{row?<div className="dept-detail"><div><span>Taux de chômage BIT</span><b>{fmt(row.unemployment,1)}%</b></div><div><span>Sous-emploi lié au temps de travail + chômage</span><b>{fmt(row.underemployment_plus_unemployment,1)}%</b></div><div><span>Sous-utilisation de la main-d’œuvre</span><b>{fmt(row.labor_underutilization,1)}%</b></div></div>:<div className="department-list">{regional2018.slice(0,6).map(d=><button key={d.department} onClick={()=>setSelected(d.department)}><span>{d.department}</span><b>{fmt(d.labor_underutilization,1)}%</b></button>)}</div>}<div className="chart-note">Taux calculés selon les définitions de l’enquête. Les données ne constituent pas une mesure actuelle du marché du travail.</div></Panel></div>
  <Panel title="Tableau détaillé" subtitle="Filtrez les départements et exportez les résultats"><div className="table-toolbar"><label className="search-field"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un département…"/></label><span className="small-muted">{filtered.length} résultat(s)</span></div><div className="table-wrap"><table><thead><tr><th>Département</th><th>Chômage BIT</th><th>Sous-emploi + chômage</th><th>Sous-utilisation main-d’œuvre</th></tr></thead><tbody>{filtered.map(d=><tr key={d.department} onClick={()=>setSelected(d.department)} className="click-row"><td><b>{d.department}</b></td><td>{fmt(d.unemployment,1)}%</td><td>{fmt(d.underemployment_plus_unemployment,1)}%</td><td>{fmt(d.labor_underutilization,1)}%</td></tr>)}</tbody></table></div></Panel>
 </>;
}

function Sources({showMethod,setShowMethod}) {
 return <>
  <div className="source-hero"><div className="source-hero-icon"><ShieldCheck size={24}/></div><div><div className="eyebrow">TRAÇABILITÉ STATISTIQUE</div><h2>Un chiffre doit pouvoir être vérifié.</h2><p>Chaque indicateur est associé à son producteur, sa période, son niveau géographique et ses limites d’interprétation.</p></div></div>
  <div className="source-cards">{sources.map((s,i)=><article className="source-card" key={s.id}><div className="source-card-top"><span className="source-index">0{i+1}</span><span className="tag">{s.type}</span></div><h3>{s.name}</h3><div className="source-meta"><span><b>Période</b>{s.period}</span><span><b>Couverture</b>{s.level}</span></div><p>{s.note}</p><a href={s.url} target="_blank" rel="noreferrer">Consulter la source <ChevronRight size={14}/></a></article>)}</div>
  <Panel title="Règles de lecture et de qualité" subtitle="Les garde-fous intégrés au prototype"><div className="rules-grid"><div><ShieldCheck/><b>Ne pas mélanger les millésimes</b><p>Les résultats ERI-ESI 2018 et les estimations nationales 2025 sont présentés dans des modules distincts.</p></div><div><Activity/><b>Chômage ≠ sous-emploi</b><p>Le taux de chômage ne mesure pas toutes les formes de sous-utilisation de la main-d’œuvre.</p></div><div><Globe2/><b>Enquête ≠ registre administratif</b><p>Une enquête par sondage et un registre de personnes ou d’entreprises ne produisent pas les mêmes statistiques.</p></div><div><FileText/><b>Source et méthode visibles</b><p>Les chiffres doivent conserver leur unité, leur définition, leur période et leur producteur.</p></div></div><button className="method-toggle" onClick={()=>setShowMethod(!showMethod)}>{showMethod?'Masquer':'Afficher'} les définitions statistiques <ChevronRight size={14}/></button>{showMethod&&<div className="definitions"><p><b>Taux de chômage BIT :</b> proportion de la population active sans emploi, disponible pour travailler et en recherche active d’un emploi selon la définition applicable à la source.</p><p><b>Taux d’activité :</b> part de la population en âge de travailler qui est en emploi ou au chômage.</p><p><b>Taux d’emploi :</b> part de la population en âge de travailler qui occupe un emploi.</p><p><b>Sous-utilisation de la main-d’œuvre :</b> indicateur plus large qui intègre différentes formes de besoins non satisfaits en emploi, selon les composantes et définitions de l’enquête.</p></div>}</Panel>
 </>;
}

const tooltipStyle = { background:'#102131', border:'1px solid #2b4052', borderRadius:9, color:'#f2f5f7', fontSize:11 };

createRoot(document.getElementById('root')).render(<App/>);
