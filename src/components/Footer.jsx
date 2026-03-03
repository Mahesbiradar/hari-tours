import { LOGO, WA, PHONES, C } from "../data/data";
import { WAIcon, PhoneIcon } from "./Icons";

function Footer({setPage}) {
  const go=(p)=>{setPage(p);window.scrollTo(0,0);};
  return (
    <footer style={{background:C.dark,color:"#94a3b8",fontFamily:"Poppins,sans-serif"}}>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"56px 24px 28px",width:"100%",boxSizing:"border-box"}}>
        <div id="foot-grid" style={{display:"grid",gridTemplateColumns:"minmax(0,2fr) minmax(0,1fr) minmax(0,1fr)",gap:40,marginBottom:40}}>
          <div>
            <img src={LOGO} alt="Hari Tours" style={{height:56,objectFit:"contain",marginBottom:16}}/>
            <p style={{fontSize:14,lineHeight:1.85,color:"#64748b",maxWidth:280}}>Your journey, our responsibility. Trusted travel partner for Karnataka families, pilgrim groups & nature lovers since 2025.</p>
            <div style={{marginTop:18,display:"flex",gap:10}}>
              <a href={"https://wa.me/"+WA} target="_blank" rel="noopener noreferrer"
                style={{background:C.green,width:38,height:38,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textDecoration:"none"}}>
                <WAIcon sz={18}/>
              </a>
              <a href="tel:6361589164" style={{background:C.blue,width:38,height:38,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",textDecoration:"none"}}>
                <PhoneIcon/>
              </a>
            </div>
          </div>
          <div>
            <div style={{color:"#fff",fontWeight:700,marginBottom:16,fontSize:13,letterSpacing:"1px",textTransform:"uppercase"}}>Quick Links</div>
            {[["home","Home"],["packages","Packages"],["about","About Us"],["contact","Contact"]].map(([p,l])=>(
              <div key={p} style={{marginBottom:10}}>
                <button onClick={()=>go(p)} style={{background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:14,padding:0,fontFamily:"Poppins,sans-serif",transition:"color .2s"}}
                  onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="#64748b"}>{l}</button>
              </div>
            ))}
          </div>
          <div>
            <div style={{color:"#fff",fontWeight:700,marginBottom:16,fontSize:13,letterSpacing:"1px",textTransform:"uppercase"}}>Contact</div>
            {PHONES.map(n=>(
              <div key={n} style={{display:"flex",alignItems:"center",gap:8,marginBottom:10,fontSize:14,color:"#64748b"}}>
                <PhoneIcon/>{n}
              </div>
            ))}
            <div style={{marginTop:12,fontSize:14,color:"#64748b"}}>Karnataka, India</div>
            <div style={{marginTop:16,display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.07)",borderRadius:10,padding:"8px 14px",border:"1px solid rgba(255,255,255,.08)"}}>
              <div style={{display:"flex",gap:2}}>{[1,2,3,4,5].map(i=><span key={i} style={{color:"#f59e0b",fontSize:14}}>{"\u2605"}</span>)}</div>
              <span style={{color:"#fff",fontWeight:700,fontSize:14}}>4.9</span>
              <span style={{color:"#64748b",fontSize:12}}>Google Rating</span>
            </div>
          </div>
        </div>
        <div style={{borderTop:"1px solid #1e293b",paddingTop:20,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
          <div style={{fontSize:13,color:"#475569"}}>{"\u00A9"} 2025 Hari Tours and Travel Management. All rights reserved.</div>
          <div style={{fontSize:13,color:"#475569",fontStyle:"italic"}}>"Travel with comfort, return with memories."</div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#foot-grid{grid-template-columns:1fr!important}}`}</style>
    </footer>
  );
}


export default Footer;

