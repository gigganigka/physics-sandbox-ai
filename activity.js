(() => {
  const KEY='physics-activity-v1';
  const day=(date=new Date())=>{const p=new Intl.DateTimeFormat('en',{timeZone:'Asia/Qyzylorda',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);const get=t=>p.find(x=>x.type===t).value;return `${get('year')}-${get('month')}-${get('day')}`};
  function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&x.version===1&&x.days&&typeof x.days==='object')return x}catch{}return {version:1,started:day(),days:{}}}
  function record(type,lab='') {if(!['visits','explanations','launches','notes'].includes(type))return;const data=read(),key=day();const row=data.days[key]??={visits:0,explanations:0,launches:0,notes:0,labs:{}};row[type]=(Number(row[type])||0)+1;if(type==='launches'&&lab){const name=String(lab).slice(0,100);row.labs??={};row.labs[name]=(Number(row.labs[name])||0)+1;}const dates=Object.keys(data.days).sort();dates.slice(0,Math.max(0,dates.length-90)).forEach(k=>delete data.days[k]);try{localStorage.setItem(KEY,JSON.stringify(data));window.dispatchEvent(new Event('physics-activity'))}catch{window.physicsActivity.storageUnavailable=true}}
  window.physicsActivity={read,record,day,key:KEY,storageUnavailable:false};
  if(document.querySelector('#formulaList')||document.querySelector('#experimentPicker'))record('visits');
  document.addEventListener('toggle',e=>{if(e.target.matches?.('#formulaList details')&&e.target.open)record('explanations')},true);
  document.addEventListener('click',e=>{if(!e.target.closest?.('#play'))return;if(typeof running!=='undefined'&&!running&&typeof t!=='undefined'&&(t===0||e.target.closest('#play').textContent.includes('Повторить'))){record('launches',document.querySelector('#experimentTitle')?.textContent||'Эксперимент')}},true);
  let lastNote='';
  document.addEventListener('click',e=>{if(!e.target.closest?.('#save'))return;try{const notes=JSON.parse(localStorage.getItem('physics-notes')||'[]');const id=notes[0]?.id;if(id&&id!==lastNote){record('notes');lastNote=id}}catch{}});
})();
