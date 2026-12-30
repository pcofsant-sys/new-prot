"use client";

import { useMemo, useState } from "react";
import Papa from "papaparse";
import { demoRows, demoClients, type LedgerRow } from "@/lib/demo";
import { calculateClient, inr, type ClientMetrics } from "@/lib/finance";

type Tab = "overview" | "checks" | "forecast" | "mapping";

export default function Home() {
  const [rows, setRows] = useState<LedgerRow[]>(demoRows);
  const [clientId, setClientId] = useState(demoClients[0].id);
  const [tab, setTab] = useState<Tab>("overview");
  const [uploaded, setUploaded] = useState(false);
  const client = demoClients.find(c => c.id === clientId)!;
  const metrics = useMemo(() => calculateClient(rows.filter(r => r.clientId === clientId), client), [rows, clientId, client]);
  const clientRows = rows.filter(r => r.clientId === clientId);
  const alerts = getAlerts(metrics, clientRows);

  function importCsv(file?: File) {
    if (!file) return;
    Papa.parse<Record<string, string>>(file, {
      header: true, skipEmptyLines: true,
      complete: result => {
        const parsed = result.data.map((r, i) => ({
          id: `upload-${Date.now()}-${i}`,
          clientId,
          date: r.date?.trim() || "",
          ledger: r.ledger?.trim() || "",
          group: r.group?.trim() || "UNMAPPED",
          type: (r.type?.trim().toLowerCase() || "expense") as LedgerRow["type"],
          amount: Number((r.amount || "").replaceAll(",", "")),
          status: r.status?.trim() || "actual",
          party: r.party?.trim() || ""
        })).filter(r => r.date && r.ledger && Number.isFinite(r.amount));
        setRows(prev => [...prev.filter(r => r.clientId !== clientId), ...parsed]);
        setUploaded(true);
        setTab("overview");
      }
    });
  }

  return <main className="shell">
    <header className="topbar">
      <div className="brand"><div className="brandmark">C</div><div><b>CFO Desk</b><small>MONTHLY ADVISORY WORKSPACE</small></div></div>
      <div className="topright"><span className="local-pill">● LOCAL DEMO</span><span className="avatar">FD</span></div>
    </header>
    <section className="intro">
      <div><div className="eyebrow">PORTFOLIO / FINANCIAL CONTROL</div><h1>Good evening.</h1><p>Review cash, margins and exceptions across your D2C portfolio.</p></div>
      <div className="period"><span>REPORTING PERIOD</span><b>November 2026</b><small>FY 2026–27 · INR · Asia/Kolkata</small></div>
    </section>
    <section className="clientbar">
      <div><label htmlFor="client">ACTIVE CLIENT</label><select id="client" value={clientId} onChange={e => setClientId(e.target.value)}>{demoClients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
      <div className="sync"><span className="dot"></span><div><b>Demo dataset loaded</b><small>Not connected to live accounting data</small></div></div>
      <label className="upload">↑ Import CSV<input type="file" accept=".csv,text/csv" onChange={e => importCsv(e.target.files?.[0])}/></label>
    </section>
    <nav className="tabs">
      {(["overview","checks","forecast","mapping"] as Tab[]).map(t => <button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{({overview:"Overview",checks:"Data checks",forecast:"13-week forecast",mapping:"Ledger mapping"})[t]}</button>)}
    </nav>

    {tab === "overview" && <>
      <div className="sectionhead"><div><h2>Monthly financial snapshot</h2><p>Calculated from the currently loaded ledger rows.</p></div><span className="tag">DEMO DATA · NOT FINAL</span></div>
      <div className="metrics">
        <Metric label="Net revenue" value={inr(metrics.revenue)} sub="Excludes GST; demo ledger basis" />
        <Metric label="Gross margin" value={pct(metrics.grossMargin)} sub={`Gross profit ${inr(metrics.grossProfit)}`} />
        <Metric label="Contribution margin" value={pct(metrics.contributionMargin)} sub={`Contribution ${inr(metrics.contributionProfit)}`} />
        <Metric label="EBITDA" value={inr(metrics.ebitda)} sub="Operating basis; see assumptions" />
        <Metric label="Closing cash" value={inr(metrics.cash)} sub="Latest demo cash balance" />
        <Metric label="Cash runway" value={metrics.runwayDays === null ? "Missing" : `${metrics.runwayDays.toFixed(0)} days`} sub="Based on average net cash burn" />
      </div>
      <div className="two-col">
        <section className="panel"><div className="panelhead"><div><h3>Priority alerts</h3><p>Rules-based exceptions; no AI-generated numbers.</p></div><span className="count">{alerts.length}</span></div>
          {alerts.map((a,i)=><div className="alert" key={i}><span className={`alerticon ${a.level}`}>{a.level==="danger"?"!":"i"}</span><div><b>{a.title}</b><p>{a.detail}</p></div></div>)}
          {!alerts.length && <p className="empty">No alerts from available data.</p>}
        </section>
        <section className="panel"><div className="panelhead"><div><h3>Largest expense groups</h3><p>Current period · absolute amounts</p></div></div>
          {metrics.expenseGroups.slice(0,5).map(([name,value])=><div className="barrow" key={name}><div><span>{name}</span><b>{inr(value)}</b></div><div className="bar"><i style={{width:`${metrics.expenseGroups[0]?.[1] ? value/metrics.expenseGroups[0][1]*100 : 0}%`}}/></div></div>)}
        </section>
      </div>
      <section className="panel tablepanel"><div className="panelhead"><div><h3>Source ledger rows</h3><p>Every figure above is derived from these records.</p></div><span className="muted">{clientRows.length} rows</span></div>
        <div className="tablewrap"><table><thead><tr><th>Date</th><th>Ledger</th><th>Reporting group</th><th>Type</th><th className="right">Amount</th></tr></thead><tbody>{clientRows.slice(0,12).map(r=><tr key={r.id}><td>{r.date}</td><td>{r.ledger}</td><td><span className={r.group==="UNMAPPED"?"unmapped":"group"}>{r.group}</span></td><td>{r.type}</td><td className="right">{inr(r.amount)}</td></tr>)}</tbody></table></div>
      </section>
    </>}

    {tab === "checks" && <><div className="sectionhead"><div><h2>Data quality checks</h2><p>Failures should block final report approval.</p></div><span className="tag warning">DEMO VALIDATION</span></div><div className="panel">{[
      ["Trial balance","Not testable","Debit/credit journal columns are not included in this starter template."],
      ["Ledger mapping",clientRows.some(r=>r.group==="UNMAPPED")?"FAIL":"PASS",clientRows.filter(r=>r.group==="UNMAPPED").length+" unmapped rows."],
      ["Receivables tie-out","MISSING","No receivables control-account ageing import provided."],
      ["Payables tie-out","MISSING","No payables control-account ageing import provided."],
      ["Opening cash to bank","MISSING","Bank statement upload/reconciliation is not implemented."],
      ["Source freshness","STALE","Demo dataset only; no live connector is configured."]
    ].map(([name,status,detail])=><div className="checkrow" key={name}><div><b>{name}</b><small>{detail}</small></div><span className={`status ${status==="PASS"?"pass":status==="FAIL"?"fail":"missing"}`}>{status}</span></div>)}</div></>}

    {tab === "forecast" && <><div className="sectionhead"><div><h2>13-week cash forecast</h2><p>Illustrative weekly scenarios calculated from demo assumptions.</p></div><span className="tag warning">NOT A MANAGEMENT FORECAST</span></div><div className="scenario-grid">{(["Base","Downside","Upside"] as const).map((s,i)=><div className="panel" key={s}><span className="eyebrow">{s.toUpperCase()} CASE</span><h3>{inr(metrics.cash + (i-1)*-350000)}</h3><p>Illustrative ending cash after 13 weeks</p><div className="forecastline"><span>Weekly net flow assumption</span><b>{inr((i===0?-25000:i===1?-65000:25000))}</b></div><div className="forecastline"><span>Assumption status</span><b>Manual demo input</b></div></div>)}</div><div className="notice">The starter includes a forecast layout only. A production forecast requires dated receipts, supplier payments, payroll, GST, EMI schedules and editable assumptions. Missing obligations must never default to zero.</div></>}

    {tab === "mapping" && <><div className="sectionhead"><div><h2>Ledger mapping</h2><p>Unmapped rows are excluded from confident reporting classifications.</p></div><span className="tag">CLIENT-SCOPED</span></div><div className="panel tablepanel"><div className="tablewrap"><table><thead><tr><th>Source ledger</th><th>Current group</th><th>Rows</th></tr></thead><tbody>{Object.entries(clientRows.reduce<Record<string,{group:string,count:number}>>((a,r)=>{a[r.ledger]??={group:r.group,count:0};a[r.ledger].count++;return a},{})).map(([ledger,v])=><tr key={ledger}><td>{ledger}</td><td><span className={v.group==="UNMAPPED"?"unmapped":"group"}>{v.group}</span></td><td>{v.count}</td></tr>)}</tbody></table></div><p className="notice">Mapping edits and persistence are not enabled in this no-cost starter. Use the CSV template to supply a group column.</p></div></>}

    <footer><span>CFO Desk · Local prototype</span><span>{uploaded?"CSV imported in this browser session":"Demo data · no external connections"} · No client data is transmitted</span></footer>
  </main>;
}

function Metric({label,value,sub}:{label:string;value:string;sub:string}) { return <div className="metric"><span>{label}</span><strong>{value}</strong><small>{sub}</small></div>; }
function pct(v:number|null) { return v===null?"Missing":`${v.toFixed(1)}%`; }
function getAlerts(m:ClientMetrics, rows:LedgerRow[]) {
  const a:{level:"danger"|"warning";title:string;detail:string}[]=[];
  if(rows.some(r=>r.group==="UNMAPPED")) a.push({level:"danger",title:"Unmapped ledger detected",detail:`${rows.filter(r=>r.group==="UNMAPPED").length} source rows need classification.`});
  if(m.grossMargin!==null && m.grossMargin<40) a.push({level:"warning",title:"Gross margin below 40%",detail:`Calculated gross margin is ${m.grossMargin.toFixed(1)}%. Review product and fulfilment costs.`});
  if(m.runwayDays!==null && m.runwayDays<60) a.push({level:"danger",title:"Cash runway below 60 days",detail:`Calculated runway is ${m.runwayDays.toFixed(0)} days using the demo burn assumption.`});
  if(rows.some(r=>r.type==="receivable" && r.status==="overdue")) a.push({level:"warning",title:"Overdue customer balance",detail:"At least one imported customer receivable is marked overdue."});
  return a;
}
