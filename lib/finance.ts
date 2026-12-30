export type Client = { id:string; name:string; minimumCash:number };
export type LedgerRow = { id:string; clientId:string; date:string; ledger:string; group:string; type:"revenue"|"cogs"|"variable"|"opex"|"cash"|"receivable"|"payable"; amount:number; status:string; party:string };
export type ClientMetrics = { revenue:number; cogs:number; grossProfit:number; grossMargin:number|null; contributionProfit:number; contributionMargin:number|null; ebitda:number; cash:number; runwayDays:number|null; expenseGroups:[string,number][] };

export function calculateClient(rows:LedgerRow[], client:Client):ClientMetrics {
  const sum=(type:LedgerRow["type"])=>rows.filter(r=>r.type===type).reduce((s,r)=>s+r.amount,0);
  const revenue=sum("revenue"), cogs=sum("cogs"), variable=sum("variable"), opex=sum("opex");
  const grossProfit=revenue-cogs;
  const contributionProfit=grossProfit-variable;
  const cash=rows.filter(r=>r.type==="cash").reduce((s,r)=>s+r.amount,0);
  const monthlyBurn=Math.max(0,opex+variable-revenue*0.05);
  const expenses=new Map<string,number>();
  rows.filter(r=>["cogs","variable","opex"].includes(r.type)).forEach(r=>expenses.set(r.group,(expenses.get(r.group)||0)+r.amount));
  return {
    revenue,cogs,grossProfit,grossMargin:revenue>0?grossProfit/revenue*100:null,
    contributionProfit,contributionMargin:revenue>0?contributionProfit/revenue*100:null,
    ebitda:revenue-cogs-variable-opex,cash,
    runwayDays:monthlyBurn>0?cash/(monthlyBurn/30):null,
    expenseGroups:[...expenses.entries()].sort((a,b)=>b[1]-a[1])
  };
}


export function inr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
