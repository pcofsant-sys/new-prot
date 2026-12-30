import type { Client, LedgerRow } from "./finance";
export type { LedgerRow } from "./finance";
export const demoClients:Client[]=[
  {id:"client-a",name:"Mitti & More (Demo)",minimumCash:500000},
  {id:"client-b",name:"Urban Pantry (Demo)",minimumCash:750000},
  {id:"client-c",name:"Nila Living (Demo)",minimumCash:400000}
];
const base:LedgerRow[]=[
  {id:"a1",clientId:"client-a",date:"2026-11-02",ledger:"Online sales",group:"Revenue",type:"revenue",amount:5200000,status:"actual",party:""},
  {id:"a2",clientId:"client-a",date:"2026-11-03",ledger:"Product purchases",group:"COGS",type:"cogs",amount:2850000,status:"actual",party:""},
  {id:"a3",clientId:"client-a",date:"2026-11-04",ledger:"Marketplace & gateway",group:"Selling costs",type:"variable",amount:520000,status:"actual",party:""},
  {id:"a4",clientId:"client-a",date:"2026-11-05",ledger:"Performance marketing",group:"Marketing",type:"opex",amount:980000,status:"actual",party:""},
  {id:"a5",clientId:"client-a",date:"2026-11-06",ledger:"Warehouse rent",group:"Rent",type:"opex",amount:180000,status:"actual",party:""},
  {id:"a6",clientId:"client-a",date:"2026-11-07",ledger:"Courier & reverse logistics",group:"Logistics",type:"variable",amount:410000,status:"actual",party:""},
  {id:"a7",clientId:"client-a",date:"2026-11-08",ledger:"Cash at bank",group:"Cash",type:"cash",amount:950000,status:"actual",party:""},
  {id:"a8",clientId:"client-a",date:"2026-11-09",ledger:"Influencer campaign",group:"UNMAPPED",type:"opex",amount:375000,status:"actual",party:""},
  {id:"a9",clientId:"client-a",date:"2026-11-10",ledger:"Trade receivable - Retailer A",group:"Receivables",type:"receivable",amount:240000,status:"overdue",party:"Retailer A"},
  {id:"a10",clientId:"client-a",date:"2026-11-11",ledger:"Packaging",group:"Packaging",type:"variable",amount:155000,status:"actual",party:""},
  {id:"b1",clientId:"client-b",date:"2026-11-02",ledger:"Online sales",group:"Revenue",type:"revenue",amount:4100000,status:"actual",party:""},
  {id:"b2",clientId:"client-b",date:"2026-11-03",ledger:"Product purchases",group:"COGS",type:"cogs",amount:2100000,status:"actual",party:""},
  {id:"b3",clientId:"client-b",date:"2026-11-04",ledger:"Marketing",group:"Marketing",type:"opex",amount:480000,status:"actual",party:""},
  {id:"b4",clientId:"client-b",date:"2026-11-05",ledger:"Cash at bank",group:"Cash",type:"cash",amount:1900000,status:"actual",party:""},
  {id:"c1",clientId:"client-c",date:"2026-11-02",ledger:"Online sales",group:"Revenue",type:"revenue",amount:2700000,status:"actual",party:""},
  {id:"c2",clientId:"client-c",date:"2026-11-03",ledger:"Product purchases",group:"COGS",type:"cogs",amount:1350000,status:"actual",party:""},
  {id:"c3",clientId:"client-c",date:"2026-11-04",ledger:"Cash at bank",group:"Cash",type:"cash",amount:1250000,status:"actual",party:""}
];
export const demoRows=base;
