import {useState} from 'react';import Intro from '../components/Intro';import Drawer from '../components/Drawer';
export default function Home(){const[rows,setRows]=useState([]);const[drawerOpen,setDrawerOpen]=useState(false);const[editingIndex,setEditingIndex]=useState(null);
function addRow(){setEditingIndex(rows.length);setDrawerOpen(true);}function saveRow(obj){const n=[...rows];if(editingIndex===rows.length){n.push(obj);}else{n[editingIndex]=obj;}setRows(n);setDrawerOpen(false);}
return(<div><Intro/><header className="flex items-center gap-2 p-4 bg-slab"><img src="/3.png" className="w-10 h-10"/><h1 className="text-xl font-bold">تحديث مركز العمليات للشرطة</h1></header>
<main className="p-4"><button onClick={addRow} className="btn btn-primary mb-4">➕ إضافة سطر جديد</button>
<div className="space-y-2">{rows.map((r,i)=><div key={i} className="card flex justify-between items-center"><div>{r.name} {r.code} {r.status!=='في الخدمة'?`(${r.status})`:''} {r.location!=='لا شيء'?`- (${r.location})`:''}</div><button className="btn btn-ghost" onClick={()=>{setEditingIndex(i);setDrawerOpen(true);}}>✏️ تعديل</button></div>)}</div>
<section className="mt-6 card"><h2 className="text-lg font-bold mb-2">📌 استلام العمليات 📌</h2>
<p>عدد واسماء الوحدات في الميدان: ({rows.filter(r=>r.status!=='خارج الخدمة').length})</p>
{rows.filter(r=>r.status!=='خارج الخدمة').map((r,i)=><div key={i}>{r.name} {r.code} {r.status!=='في الخدمة'?`(${r.status})`:''} {r.location!=='لا شيء'?`- (${r.location})`:''}</div>)}
<div className="mt-2"><h3 className="font-bold">وحدات سبيد يونت:</h3>{rows.filter(r=>r.status==='سبيد يونت').map((r,i)=><div key={i}>{r.name} {r.code}</div>)}</div>
<div className="mt-2"><h3 className="font-bold">وحدات دباب:</h3>{rows.filter(r=>r.status==='دباب').map((r,i)=><div key={i}>{r.name} {r.code}</div>)}</div>
<div className="mt-2"><h3 className="font-bold">وحدات مشتركة:</h3>{rows.filter(r=>r.status==='مشتركة').map((r,i)=><div key={i}>{r.name} {r.code}</div>)}</div>
<div className="mt-2"><h3 className="font-bold">خارج الخدمة: ({rows.filter(r=>r.status==='خارج الخدمة').length})</h3>{rows.filter(r=>r.status==='خارج الخدمة').map((r,i)=><div key={i}>{r.name} {r.code}</div>)}</div>
</section>
</main>
<Drawer open={drawerOpen} initial={rows[editingIndex]} showPartner={rows[editingIndex]?.status==='مشتركة'} onAddPartner={()=>alert('اختر شريك')} onSave={saveRow} onClose={()=>setDrawerOpen(false)}/>
</div>)}