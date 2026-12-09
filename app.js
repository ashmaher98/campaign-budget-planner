'use strict';
const byId = id => document.getElementById(id);
const num = value => { const n = Number(value); return Number.isFinite(n) && n >= 0 ? n : 0; };
const money = (n, currency) => new Intl.NumberFormat('en-AU',{style:'currency',currency,maximumFractionDigits:2}).format(n);
const integer = n => new Intl.NumberFormat('en-AU',{maximumFractionDigits:0}).format(n);
const pct = n => n === null ? '—' : n.toFixed(1)+'%';
const storage = {
  load(key, fallback) { try { const x = JSON.parse(localStorage.getItem(key)); return x && Array.isArray(x.rows) ? x : fallback; } catch { return fallback; } },
  save(key, data) { try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch { return false; } }
};
function csvCell(value) { let s = String(value ?? ''); if (typeof value === 'string' && /^[\s]*[=+@-]/.test(s)) s = "'"+s; return '"'+s.replaceAll('"','""')+'"'; }
function downloadCsv(name, rows) { const blob = new Blob(['\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); }
function metric(parent, label, value, css='') { const card=document.createElement('div'); card.className='stat'; const l=document.createElement('span'); l.textContent=label; const v=document.createElement('strong'); v.className=css; v.textContent=value; card.append(l,v); parent.append(card); }
function bar(parent, label, value, max, display) { const row=document.createElement('div'); row.className='chart-row'; const name=document.createElement('span'); name.textContent=label; const track=document.createElement('div'); track.className='track'; const fill=document.createElement('div'); fill.className='bar'; fill.style.width=(max > 0 ? Math.max(0,Math.min(100,100*value/max)) : 0)+'%'; track.append(fill); const text=document.createElement('span'); text.textContent=display; row.append(name,track,text); parent.append(row); }
function fieldCell(row, name, type, value, onInput) { const td=document.createElement('td'); const input=document.createElement('input'); input.type=type; input.value=value; input.setAttribute('aria-label',name); if(type==='number'){input.min='0';input.step='any';input.inputMode='decimal';} input.addEventListener('input',()=>onInput(type==='number'?num(input.value):input.value)); td.append(input); row.append(td); return input; }
function textCell(row, value) { const td=document.createElement('td'); td.textContent=value; row.append(td); return td; }
function removeCell(row,onClick) { const td=document.createElement('td'); const b=document.createElement('button'); b.textContent='Remove'; b.addEventListener('click',onClick); td.append(b); row.append(td); }

const key='campaign-budget-planner-v1';
const blank=()=>({name:'New campaign',limit:0,currency:'AUD',rows:[]});
const example=()=>({name:'Summer community campaign (demo)',limit:20000,currency:'AUD',rows:[
{item:'Creative production',category:'Design',planned:2500,actual:2100},
{item:'Paid social',category:'Media',planned:4500,actual:4200},
{item:'Activity and staging',category:'Activation',planned:6500,actual:6700},
{item:'Prizes and giveaways',category:'Promotions',planned:3000,actual:2450},
{item:'Contingency',category:'Contingency',planned:2000,actual:0}]});
let state=storage.load(key,example());
function save(){ byId('status').textContent=storage.save(key,state)?'Saved on this device.':'Browser storage unavailable; export to keep your changes.'; }
function showSetup(){byId('name').value=state.name;byId('limit').value=state.limit;byId('currency').value=state.currency;}
function refresh(){const result=summariseBudget(state.rows,state.limit), m=n=>money(n,state.currency);const stats=byId('stats');stats.replaceChildren();metric(stats,'Planned',m(result.planned));metric(stats,'Actual spend',m(result.actual));metric(stats,'Budget remaining',m(result.remaining),result.remaining<0?'negative':'positive');metric(stats,'Unallocated',m(result.unallocated),result.unallocated<0?'negative':'');metric(stats,'Planned vs actual',m(result.variance),result.variance<0?'negative':'positive');metric(stats,'Budget used',pct(result.utilisation));
const chart=byId('chart');chart.replaceChildren();const cats=categoryTotals(state.rows);if(!cats.length){chart.textContent='Add an expense to see allocation.';} else {for(const [label,value] of cats)bar(chart,label,value,result.planned,m(value));} }
function render(){showSetup();const body=byId('rows');body.replaceChildren();state.rows.forEach((r,i)=>{const tr=document.createElement('tr');let variance;function update(){variance.textContent=money(r.planned-r.actual,state.currency);variance.className=r.planned<r.actual?'negative':'';refresh();save();}
fieldCell(tr,'Expense '+(i+1),'text',r.item,v=>{r.item=v;save();});fieldCell(tr,'Category '+(i+1),'text',r.category,v=>{r.category=v;refresh();save();});fieldCell(tr,'Planned cost '+(i+1),'number',r.planned,v=>{r.planned=v;update();});fieldCell(tr,'Actual cost '+(i+1),'number',r.actual,v=>{r.actual=v;update();});variance=textCell(tr,money(r.planned-r.actual,state.currency));if(r.actual>r.planned)variance.className='negative';removeCell(tr,()=>{state.rows.splice(i,1);render();save();});body.append(tr);});refresh();}
byId('name').addEventListener('input',e=>{state.name=e.target.value;save();});
byId('limit').addEventListener('input',e=>{state.limit=num(e.target.value);refresh();save();});
byId('currency').addEventListener('change',e=>{state.currency=e.target.value;render();save();});
byId('add').addEventListener('click',()=>{state.rows.push({item:'',category:'',planned:0,actual:0});render();save();byId('rows').lastElementChild.querySelector('input').focus();});
byId('sample').addEventListener('click',()=>{if(confirm('Replace your current campaign with fictional sample data?')){state=example();render();save();}});
byId('reset').addEventListener('click',()=>{if(confirm('Clear all campaign items and settings?')){state=blank();render();save();}});
byId('export').addEventListener('click',()=>downloadCsv('campaign-budget.csv',[['Campaign','Currency','Approved budget','Expense','Category','Planned','Actual','Variance'],...state.rows.map(r=>[state.name,state.currency,state.limit,r.item,r.category,r.planned,r.actual,r.planned-r.actual])]));
render();
