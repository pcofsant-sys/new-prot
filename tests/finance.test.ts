import { describe, expect, it } from "vitest";
import { calculateClient, type LedgerRow } from "../lib/finance";

const client={id:"x",name:"Example",minimumCash:1000};
const rows:LedgerRow[]=[
 {id:"1",clientId:"x",date:"2026-04-01",ledger:"Sales",group:"Revenue",type:"revenue",amount:100000,status:"actual",party:""},
 {id:"2",clientId:"x",date:"2026-04-01",ledger:"COGS",group:"COGS",type:"cogs",amount:60000,status:"actual",party:""},
 {id:"3",clientId:"x",date:"2026-04-01",ledger:"Fees",group:"Fees",type:"variable",amount:10000,status:"actual",party:""},
 {id:"4",clientId:"x",date:"2026-04-01",ledger:"Rent",group:"Rent",type:"opex",amount:5000,status:"actual",party:""},
 {id:"5",clientId:"x",date:"2026-04-01",ledger:"Bank",group:"Cash",type:"cash",amount:30000,status:"actual",party:""}
];
describe("deterministic financial calculations",()=>{
 it("calculates gross profit and gross margin",()=>{const m=calculateClient(rows,client);expect(m.grossProfit).toBe(40000);expect(m.grossMargin).toBe(40);});
 it("calculates contribution and EBITDA",()=>{const m=calculateClient(rows,client);expect(m.contributionProfit).toBe(30000);expect(m.contributionMargin).toBe(30);expect(m.ebitda).toBe(25000);});
 it("calculates cash runway from stated demo burn assumption",()=>{const m=calculateClient(rows,client);expect(m.runwayDays).toBeCloseTo(30000/(20000/30));});
 it("returns missing margin when revenue is zero",()=>{expect(calculateClient([],client).grossMargin).toBeNull();});
 it("does not mix client rows when caller scopes the input",()=>{const other={...rows[0],id:"other",clientId:"y",amount:999999};const m=calculateClient([...rows,other].filter(r=>r.clientId==="x"),client);expect(m.revenue).toBe(100000);});
});
