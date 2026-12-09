'use strict';
function summariseBudget(rows, limit) {
  const planned=rows.reduce((s,r)=>s+r.planned,0), actual=rows.reduce((s,r)=>s+r.actual,0);
  return {planned,actual,variance:planned-actual,unallocated:limit-planned,remaining:limit-actual,utilisation:limit>0?actual/limit*100:null};
}
function categoryTotals(rows) {
  const map=new Map();
  for(const r of rows){const key=r.category.trim()||'Uncategorised';map.set(key,(map.get(key)||0)+r.planned);}
  return [...map].sort((a,b)=>b[1]-a[1]);
}
if(typeof module!=='undefined') module.exports={summariseBudget,categoryTotals};
