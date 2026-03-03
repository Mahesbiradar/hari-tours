import { C, IMG_FAMILY_TRACK, IMG_GUIDE, LOGO, PHONES } from "../data/data";
import { PhoneIcon } from "../components/Icons";

function AboutPage() {
  return (
    <div style={{paddingTop:68,minHeight:"100vh",background:C.bg,fontFamily:"Poppins,sans-serif",width:"100%",maxWidth:"100%",overflowX:"hidden"}}>
      <div style={{height:280,position:"relative",overflow:"hidden",width:"100%"}}>
        <img src={IMG_FAMILY_TRACK} alt="about" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <div style={{position:"absolute",inset:0,background:"rgba(10,20,60,.78)"}}/>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,5vw,48px)",fontWeight:900,color:"#fff",marginBottom:10}}>About Hari Tours</h1>
          <p style={{color:"rgba(255,255,255,.8)",fontSize:16,margin:0}}>Serving Karnataka with trusted, comfortable travel since 2014.</p>
        </div>
      </div>
      <div style={{maxWidth:1080,margin:"0 auto",padding:"64px 24px",width:"100%",boxSizing:"border-box"}}>
        <div id="about-grid" style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)",gap:48,marginBottom:64,alignItems:"center"}}>
          <div>
            <div style={{color:C.orange,fontWeight:700,fontSize:12,letterSpacing:"3px",textTransform:"uppercase",marginBottom:10}}>Who We Are</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:30,color:C.textDark,marginBottom:18,lineHeight:1.3}}>Your Trusted Karnataka Travel Partner</h2>
            <p style={{color:"#4b5563",fontSize:14,lineHeight:1.9,marginBottom:14}}>Hari Tours and Travel Management is a trusted travel partner based in Karnataka, specializing in temple tours, family trips, nature escapes, and group travel across India.</p>
            <p style={{color:"#4b5563",fontSize:14,lineHeight:1.9,marginBottom:24}}>With a fleet including cars, Tempo Travellers, mini buses, and full buses, we cater to all group sizes. Our experienced drivers and well-planned itineraries ensure every trip is safe, comfortable, and truly memorable.</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
              {[["500+","Travelers"],["50+","Packages"],["10+","Years"]].map(([n,l])=>(
                <div key={l} style={{textAlign:"center",background:"#fff",borderRadius:12,padding:"16px 10px",boxShadow:"0 2px 10px rgba(0,0,0,.06)"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:900,color:C.orange}}>{n}</div>
                  <div style={{color:C.textLight,fontSize:11,fontWeight:600,marginTop:2}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{borderRadius:20,overflow:"hidden",boxShadow:"0 8px 40px rgba(0,0,0,.12)"}}>
            <img src={IMG_GUIDE} alt="team" style={{width:"100%",height:360,objectFit:"cover"}}/>
          </div>
        </div>
        <div style={{background:"#fff",borderRadius:20,padding:36,boxShadow:"0 4px 20px rgba(0,0,0,.07)",textAlign:"center"}}>
          <img src={LOGO} alt="Hari Tours" style={{height:60,objectFit:"contain",marginBottom:16,display:"block",margin:"0 auto 16px"}}/>
          <div style={{fontStyle:"italic",color:C.textMid,fontSize:15,marginBottom:20}}>{"\u2014"} "Your Journey, Our Responsibility" {"\u2014"}</div>
          <div style={{display:"flex",justifyContent:"center",gap:16,flexWrap:"wrap"}}>
            {PHONES.map(n=>(
              <a key={n} href={"tel:"+n.replace(/\s/g,"")} style={{display:"flex",alignItems:"center",gap:8,background:C.blue,color:"#fff",borderRadius:10,padding:"10px 18px",textDecoration:"none",fontWeight:700,fontSize:14,fontFamily:"Poppins,sans-serif"}}>
                <PhoneIcon/>{n}
              </a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#about-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}


export default AboutPage;

