export default function Drawer({open,initial,onSave,onClose,onAddPartner,showPartner}){
 if(!open)return null;
 return(<div className="fixed inset-0 z-40"><div className="absolute inset-0 bg-black/60" onClick={onClose}/>
  <div className="absolute right-0 top-0 w-80 bg-card h-full p-4 overflow-y-auto">
   <h2 className="text-lg font-bold mb-3">تعديل الوحدة</h2>
   <input id="f_name" placeholder="الاسم" defaultValue={initial?.name||''} className="field mb-2"/>
   <input id="f_code" placeholder="الكود" defaultValue={initial?.code||''} className="field mb-2"/>
   <select id="f_status" defaultValue={initial?.status||'في الخدمة'} className="field mb-2">
     <option>في الخدمة</option><option>مشغول</option><option>مشغول - تدريب</option><option>مشغول - اختبار</option>
     <option>مشتركة</option><option>سبيد يونت</option><option>دباب</option><option>خارج الخدمة</option>
   </select>
   <select id="f_loc" defaultValue={initial?.location||'لا شيء'} className="field mb-2">
     <option>لا شيء</option><option>الشمال</option><option>الجنوب</option><option>الشرق</option><option>الغرب</option><option>وسط</option><option>ساندي</option><option>بوليتو</option>
   </select>
   {showPartner && <button onClick={onAddPartner} className="btn btn-primary w-full mb-2">➕ إضافة شريك</button>}
   <button onClick={()=>{const obj={name:document.getElementById('f_name').value,code:document.getElementById('f_code').value,status:document.getElementById('f_status').value,location:document.getElementById('f_loc').value};onSave(obj);}} className="btn btn-green w-full">حفظ</button>
  </div></div>)}
