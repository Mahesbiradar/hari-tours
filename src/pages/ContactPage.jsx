import { WA, PHONES, C, LOGO, IMG_FAMILY_LAKE } from "../data/data";
import { WAIcon, PhoneIcon } from "../components/Icons";

function ContactPage() {
  return (
    <div style={{paddingTop:68,minHeight:"100vh",background:C.bg,fontFamily:"Poppins,sans-serif",width:"100%",maxWidth:"100%",overflowX:"hidden"}}>
      <div style={{height:260,position:"relative",overflow:"hidden",width:"100%"}}>
        <img src={IMG_FAMILY_LAKE} alt="contact" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <div style={{position:"absolute",inset:0,background:"rgba(10,20,60,.78)"}}/>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,5vw,48px)",fontWeight:900,color:"#fff",marginBottom:10}}>Contact Us</h1>
          <p style={{color:"rgba(255,255,255,.8)",fontSize:16,margin:0}}>Call, WhatsApp or reach out {"\u2014"} we respond fast.</p>
        </div>
      </div>
      <div style={{maxWidth:900,margin:"0 auto",padding:"56px 24px",width:"100%",boxSizing:"border-box"}}>
        <div id="con-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:28}}>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {[
              {title:"Call Us",lines:PHONES,color:C.blue,icon:<PhoneIcon/>},
              {title:"WhatsApp",lines:["Chat with us instantly","Quick replies guaranteed","Available 7AM \u2013 10PM"],color:C.green,icon:<WAIcon sz={18}/>},
              {title:"Based In",lines:["Chintamani,Karnataka, India","Serving Major Tourist places","& all of Karnataka"],color:C.orange,icon:<span style={{fontSize:16}}>{"\u{1F4CD}"}</span>},
            ].map(item=>(
              <div key={item.title} style={{background:"#fff",borderRadius:14,padding:20,boxShadow:"0 2px 12px rgba(0,0,0,.06)",display:"flex",gap:14}}>
                <div style={{width:44,height:44,borderRadius:12,background:item.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",flexShrink:0}}>{item.icon}</div>
                <div>
                  <div style={{fontWeight:800,color:C.textDark,fontSize:14,marginBottom:6}}>{item.title}</div>
                  {item.lines.map(l=><div key={l} style={{color:C.textLight,fontSize:13,lineHeight:1.7}}>{l}</div>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{background:"#fff",borderRadius:20,padding:32,boxShadow:"0 8px 36px rgba(0,0,0,.1)"}}>
            <img src={LOGO} alt="Hari Tours" style={{height:52,objectFit:"contain",marginBottom:18,display:"block"}}/>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:20,color:C.textDark,marginBottom:18}}>Reach Out Now</h3>
            <a href={"https://wa.me/"+WA+"?text=Hello Hari Tours! I would like to enquire about a tour."} target="_blank" rel="noopener noreferrer"
              style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,background:C.green,color:"#fff",borderRadius:12,padding:"13px",fontWeight:800,fontSize:15,textDecoration:"none",marginBottom:12,fontFamily:"Poppins,sans-serif",boxShadow:"0 4px 16px rgba(37,211,102,.35)"}}>
              <WAIcon sz={18}/>Chat on WhatsApp
            </a>
            {["6361589164","8105548060","9108138389"].map(n=>(
              <a key={n} href={"tel:"+n} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:C.blue,color:"#fff",borderRadius:10,padding:"11px",fontWeight:700,fontSize:13,textDecoration:"none",marginBottom:8,fontFamily:"Poppins,sans-serif"}}>
                <PhoneIcon/>{n.replace(/(\d{5})(\d{5})/,"$1 $2")}
              </a>
            ))}
            <div style={{marginTop:14,background:"#fffbeb",borderRadius:9,padding:"12px 14px",textAlign:"center",border:"1px solid #fde68a"}}>
              <div style={{fontWeight:700,color:"#92400e",fontSize:13}}>Available 7 AM {"\u2013"} 10 PM</div>
              <div style={{color:"#b45309",fontSize:12,marginTop:2}}>All days including weekends & holidays</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#con-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}


export default ContactPage;

