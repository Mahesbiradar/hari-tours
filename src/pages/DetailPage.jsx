import { useState } from "react";
import { WA, C, IMG_TEMPLE, IMG_FAMILY_LAKE, IMG_MOUNTAIN } from "../data/data";
import { WAIcon, PhoneIcon } from "../components/Icons";

function DetailPage({pkg,setPage}) {
  const [openDay,setOpenDay] = useState(0);
  const [form,setForm] = useState({name:"",phone:"",date:"",people:""});
  if(!pkg) return null;
  const imgSrc = pkg.img||(pkg.cat==="Temple"?IMG_TEMPLE:pkg.cat==="Family"?IMG_FAMILY_LAKE:IMG_MOUNTAIN);
  const book = () => {
    const m = "Hello Hari Tours! I want to book *"+pkg.title+"*.%0AName: "+form.name+"%0APhone: "+form.phone+"%0ADate: "+form.date+"%0APeople: "+form.people;
    window.open("https://wa.me/"+WA+"?text="+m,"_blank");
  };
  return (
    <div style={{paddingTop:68,background:C.bg,minHeight:"100vh",fontFamily:"Poppins,sans-serif",width:"100%",maxWidth:"100%",overflowX:"hidden"}}>
      <div style={{height:340,position:"relative",overflow:"hidden",width:"100%"}}>
        <img src={imgSrc} alt={pkg.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(0,0,0,.3),rgba(0,0,0,.72))"}}/>
        <div style={{position:"absolute",inset:0,padding:"28px 24px",display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
          <div style={{maxWidth:1280,margin:"0 auto",width:"100%"}}>
            <button onClick={()=>setPage("packages")} style={{background:"rgba(255,255,255,.18)",backdropFilter:"blur(8px)",color:"#fff",border:"1px solid rgba(255,255,255,.3)",borderRadius:8,padding:"6px 14px",cursor:"pointer",fontSize:12,marginBottom:12,fontFamily:"Poppins,sans-serif"}}>{"\u2190"} All Packages</button>
            <div style={{display:"flex",gap:10,marginBottom:10,flexWrap:"wrap"}}>
              <span style={{background:C.orange,color:"#fff",borderRadius:7,padding:"3px 12px",fontSize:12,fontWeight:700}}>{pkg.badge}</span>
              <span style={{background:"rgba(255,255,255,.18)",backdropFilter:"blur(8px)",color:"#fff",borderRadius:7,padding:"3px 12px",fontSize:12,fontWeight:600}}>{pkg.days} Days</span>
            </div>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(22px,4vw,40px)",fontWeight:900,color:"#fff",marginBottom:8}}>{pkg.title}</h1>
            <p style={{color:"rgba(255,255,255,.85)",fontSize:14,margin:0}}>{"\u{1F4CD}"} {pkg.dest}</p>
          </div>
        </div>
      </div>
      <div id="det-grid" style={{maxWidth:1280,margin:"0 auto",padding:"36px 24px",display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,340px)",gap:32,width:"100%",boxSizing:"border-box"}}>
        <div>
          <div style={{background:"#fff",borderRadius:16,padding:28,marginBottom:20,boxShadow:"0 2px 12px rgba(0,0,0,.06)"}}>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:20,color:C.textDark,marginBottom:12}}>About This Tour</h2>
            <p style={{color:"#4b5563",fontSize:14,lineHeight:1.9,margin:0}}>{pkg.desc} This carefully curated tour ensures you experience the very best of {pkg.dest} with expert guidance, comfortable transport, and memorable stays.</p>
          </div>
          <div style={{background:"#fff",borderRadius:16,padding:28,marginBottom:20,boxShadow:"0 2px 12px rgba(0,0,0,.06)"}}>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:20,color:C.textDark,marginBottom:20}}>Day-wise Itinerary</h2>
            {pkg.itinerary.map((item,i)=>(
              <div key={i} style={{marginBottom:6}}>
                <div onClick={()=>setOpenDay(openDay===i?-1:i)}
                  style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 18px",background:openDay===i?"#eff6ff":C.bg,borderRadius:11,cursor:"pointer",border:"1px solid "+(openDay===i?"#bfdbfe":"#f1f5f9"),transition:"all .2s"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12}}>
                    <div style={{width:32,height:32,borderRadius:"50%",background:openDay===i?C.blue:"#e5e7eb",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,color:openDay===i?"#fff":"#6b7280",flexShrink:0}}>{item.day}</div>
                    <span style={{fontWeight:700,color:openDay===i?C.blue:C.textDark,fontSize:14}}>{item.title}</span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" style={{transform:openDay===i?"rotate(180deg)":"none",transition:"transform .2s"}}><polyline points="6 9 12 15 18 9"/></svg>
                </div>
                {openDay===i&&<div style={{padding:"14px 18px 4px",color:"#4b5563",fontSize:13,lineHeight:1.8}}>{item.desc}</div>}
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
            <div style={{background:"#f0fdf4",borderRadius:14,padding:22,border:"1px solid #bbf7d0"}}>
              <h3 style={{fontWeight:800,color:"#166534",fontSize:14,marginBottom:12}}>{"\u2714"} Inclusions</h3>
              {pkg.inc.map(item=><div key={item} style={{fontSize:13,color:"#374151",padding:"3px 0",display:"flex",gap:8}}><span style={{color:"#16a34a"}}>{"\u25CF"}</span>{item}</div>)}
            </div>
            <div style={{background:"#fef2f2",borderRadius:14,padding:22,border:"1px solid #fecaca"}}>
              <h3 style={{fontWeight:800,color:"#991b1b",fontSize:14,marginBottom:12}}>{"\u2717"} Exclusions</h3>
              {pkg.exc.map(item=><div key={item} style={{fontSize:13,color:"#374151",padding:"3px 0",display:"flex",gap:8}}><span style={{color:"#dc2626"}}>{"\u25CF"}</span>{item}</div>)}
            </div>
          </div>
        </div>
        <div>
          <div style={{background:"#fff",borderRadius:18,padding:28,boxShadow:"0 8px 36px rgba(0,0,0,.12)",position:"sticky",top:88,border:"1px solid #f1f5f9"}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:900,color:C.textDark}}>{"\u20B9"}{pkg.price.toLocaleString()}</div>
            <div style={{color:"#9ca3af",fontSize:12,marginBottom:20}}>per person {"\u00B7"} {pkg.days} days</div>
            {[{label:"Your Name",type:"text",key:"name",ph:"Full name"},{label:"Phone",type:"tel",key:"phone",ph:"+91 9876543210"},{label:"Travel Date",type:"date",key:"date"},{label:"No. of Travelers",type:"number",key:"people",ph:"e.g. 4"}].map(f=>(
              <div key={f.key} style={{marginBottom:12}}>
                <label style={{fontSize:11,fontWeight:600,color:C.textLight,textTransform:"uppercase",letterSpacing:".5px",display:"block",marginBottom:4}}>{f.label}</label>
                <input type={f.type} placeholder={f.ph||""} value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})}
                  style={{display:"block",width:"100%",padding:"10px 13px",border:"2px solid "+C.border,borderRadius:9,fontSize:14,boxSizing:"border-box",outline:"none",fontFamily:"Poppins,sans-serif"}}
                  onFocus={e=>e.target.style.borderColor=C.blue}
                  onBlur={e=>e.target.style.borderColor=C.border}/>
              </div>
            ))}
            <button onClick={book} style={{width:"100%",marginTop:6,background:C.green,color:"#fff",border:"none",borderRadius:12,padding:"14px",fontWeight:800,fontSize:15,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontFamily:"Poppins,sans-serif",boxShadow:"0 4px 18px rgba(37,211,102,.4)"}}>
              <WAIcon sz={18}/>Book on WhatsApp
            </button>
            <div style={{textAlign:"center",margin:"14px 0 10px",color:"#9ca3af",fontSize:11}}>{"\u2014"} or call us directly {"\u2014"}</div>
            {["6361589164","8105548060","9108138389"].map(n=>(
              <a key={n} href={"tel:"+n} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:C.bg,borderRadius:9,padding:"9px",color:C.textDark,textDecoration:"none",fontWeight:700,fontSize:13,marginBottom:7,fontFamily:"Poppins,sans-serif"}}>
                <PhoneIcon/>{n.replace(/(\d{5})(\d{5})/,"$1 $2")}
              </a>
            ))}
            <div style={{marginTop:14,background:"#fffbeb",borderRadius:9,padding:"12px 14px",textAlign:"center",border:"1px solid #fde68a"}}>
              <div style={{fontWeight:700,color:"#92400e",fontSize:12}}>Available 7 AM {"\u2013"} 10 PM</div>
              <div style={{color:"#b45309",fontSize:11,marginTop:2}}>All days including weekends</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#det-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}


export default DetailPage;

