// Self-contained client-side tool: no accounts, analytics or third-party dependencies.
function calculate(){ const v={};
const el_price=document.getElementById('price'); if(el_price.value.trim()==='') throw new Error('Enter selling price.'); v.price=Number(el_price.value);if(!Number.isFinite(v.price)) throw new Error('Enter a valid number for selling price.');
const el_cost=document.getElementById('cost'); if(el_cost.value.trim()==='') throw new Error('Enter unit cost.'); v.cost=Number(el_cost.value);if(!Number.isFinite(v.cost)) throw new Error('Enter a valid number for unit cost.');
const el_shipping=document.getElementById('shipping'); if(el_shipping.value.trim()==='') throw new Error('Enter shipping subsidy.'); v.shipping=Number(el_shipping.value);if(!Number.isFinite(v.shipping)) throw new Error('Enter a valid number for shipping subsidy.');
const el_fees=document.getElementById('fees'); if(el_fees.value.trim()==='') throw new Error('Enter processing fees.'); v.fees=Number(el_fees.value);if(!Number.isFinite(v.fees)) throw new Error('Enter a valid number for processing fees.');
const result=(v.price-v.cost-v.shipping-v.fees);
return result;
}
const resultEl=document.getElementById('result');
const errorEl=document.getElementById('error');
function render(){ try{ const r=calculate(); if(typeof r==='number'&&!Number.isFinite(r))throw new Error('Result undefined for these inputs. Check for division by zero or unsupported values.');const format=window.APP_UNIT;let display=typeof r==='number'? new Intl.NumberFormat('en-NG',{maximumFractionDigits:3}).format(r):String(r);if(typeof r==='number') {if(format==='percent')display+=' %';else if(format==='hours')display+=' hours';else if(format==='days')display+=' days';else if(format==='months')display+=' months';else if(format==='minutes')display+=' min';else if(format==='seconds')display+=' sec';else if(format==='pixels')display+=' px';else if(format==='integer')display=String(Math.round(r));else if(format==='rem')display+=' rem';else if(format==='currency')display=''+display;}resultEl.textContent=display||'(empty)'; errorEl.textContent='';}catch(err){resultEl.textContent='—';errorEl.textContent=err.message;}}
document.getElementById('calculate').addEventListener('click',render);
document.getElementById('reset').addEventListener('click',()=>{document.querySelectorAll('input,textarea').forEach(e=>e.value='');resultEl.textContent='—';errorEl.textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(resultEl.textContent)}catch(e){errorEl.textContent='Clipboard unavailable; select the result manually.'}});
document.querySelectorAll('input,textarea').forEach(e=>e.addEventListener('input',render));
render();
