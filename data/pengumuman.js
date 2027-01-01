// PENGUMUMAN: dibaca daripada Google Sheet "Pengumuman XVR Parents", tab "Untuk App".
// Link CSV daripada File > Share > Publish to web. Kosong = tiada jalur pengumuman.
window.PENGUMUMAN=(()=>{
const SHEET="https://docs.google.com/spreadsheets/d/e/2PACX-1vT-2lSPgbPXDjD9Ti_yZCuZBFc8wwCVoehiikwlhJFZfMj1E3v5YW1DTxQux6XFhSs51GeoblMjkw-n/pub?gid=1374280002&single=true&output=csv";

const SIMPAN="pengumuman-cache",BACA="pengumuman-baca";
const ambil=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const tulis=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const csv=t=>{const R=[[""]];let q=false;for(let i=0;i<t.length;i++){const c=t[i],r=R[R.length-1];
 if(q){if(c==='"'){if(t[i+1]==='"'){r[r.length-1]+='"';i++}else q=false}else r[r.length-1]+=c}
 else if(c==='"')q=true;else if(c===",")r.push("");else if(c==="\n")R.push([""]);else if(c!=="\r")r[r.length-1]+=c}return R};
const url=l=>{if(!l)return"";if(!/^[a-z][a-z0-9+.-]*:/i.test(l))l="https://"+l;try{const u=new URL(l);return u.protocol==="https:"||u.protocol==="http:"?u.href:""}catch(e){return""}};
const hari=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// tarikh, masa atau link berubah = pengumuman baru semula
const id=p=>[p.tajuk,p.tarikh,p.masa,p.link].join("|");
const aktif=()=>ambil(SIMPAN,[]).filter(p=>p.tarikh>=hari()).sort((a,b)=>a.tarikh<b.tarikh?-1:a.tarikh>b.tarikh?1:0);
return{
 senarai:aktif,
 belumBaca:()=>{const b=ambil(BACA,[]);return aktif().filter(p=>!b.includes(id(p))).length},
 tandaBaca:()=>tulis(BACA,aktif().map(id)),
 // Ambil yang terkini. Kalau tiada internet, guna yang disimpan.
 kemas:async()=>{if(!SHEET)return tulis(SIMPAN,[]);try{
  const r=await fetch(SHEET+(SHEET.includes("?")?"&":"?")+"t="+Math.floor(Date.now()/6e4));if(!r.ok)return;
  const R=csv(await r.text()),h=R[0].map(x=>x.trim());if(h[0]!=="jenis"||h[2]!=="tarikh")return;
  tulis(SIMPAN,R.slice(1).map(v=>Object.fromEntries(h.map((k,i)=>[k,(v[i]||"").trim()]))).filter(p=>p.tajuk&&/^\d{4}-\d\d-\d\d$/.test(p.tarikh)).map(p=>({...p,link:url(p.link)})))}catch(e){}}
}})();
