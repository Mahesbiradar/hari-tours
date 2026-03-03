import { useState } from "react";
import { WA, PACKAGES, CATS, TESTIMONIALS, PHONES, C, IMG_GUIDE, IMG_TEMPLE, IMG_FAMILY_TRACK, IMG_MOUNTAIN, IMG_CANYON, IMG_FAMILY_LAKE } from "../data/data";
import { WAIcon, PhoneIcon, Stars } from "../components/Icons";
import PkgCard from "../components/PkgCard";

function HomePage({setPage,setPkg}) {
  const [cat,setCat] = useState("All");
  const [form,setForm] = useState({name:"",phone:"",date:"",people:"",pickup:"",msg:""});
  const [sent,setSent] = useState(false);

  const filtered = cat==="All"?PACKAGES:PACKAGES.filter(p=>p.cat===cat);

  const submitForm = (e) => {
    e.preventDefault();
    const m = "Hello Hari Tours!%0AName: "+form.name+"%0APhone: "+form.phone+"%0ADate: "+form.date+"%0APeople: "+form.people+"%0APickup: "+form.pickup+"%0AMessage: "+form.msg;
    window.open("https://wa.me/"+WA+"?text="+m,"_blank");
    setSent(true);
    setTimeout(()=>setSent(false),4000);
  };

  const catImgs = {
    "Temple Tours": IMG_TEMPLE,
    "Nature Trips": IMG_CANYON,
    "Family Packages": IMG_FAMILY_TRACK,
    "Group Tours": IMG_MOUNTAIN,
  };

  return (
    <div style={{fontFamily:"Poppins,sans-serif",width:"100%",maxWidth:"100%",overflowX:"hidden"}}>

      {/* -- HERO -- */}
      <section style={{minHeight:"100vh",paddingTop:68,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",width:"100%"}}>
        <img src={IMG_GUIDE} alt="hero" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center"}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(10,20,60,.87) 0%,rgba(10,45,25,.72) 60%,rgba(0,0,0,.45) 100%)"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:1280,margin:"0 auto",padding:"80px 24px",width:"100%",boxSizing:"border-box"}}>
          <div style={{maxWidth:660}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",backdropFilter:"blur(12px)",borderRadius:24,padding:"7px 18px",marginBottom:24,border:"1px solid rgba(255,255,255,.2)"}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:"#4ade80",animation:"blink 1.5s infinite"}}/>
              <span style={{color:"#e2e8f0",fontWeight:600,fontSize:13,letterSpacing:".5px"}}>Karnataka's Most Trusted Travel Partner</span>
            </div>
            <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(34px,6vw,66px)",fontWeight:900,color:"#fff",lineHeight:1.1,marginBottom:20,letterSpacing:"-.02em"}}>
              Your Journey,<br/>
              <span style={{background:"linear-gradient(90deg,#fbbf24,#f97316)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                Our Responsibility
              </span>
            </h1>
            <p style={{color:"rgba(255,255,255,.82)",fontSize:17,lineHeight:1.8,marginBottom:36,maxWidth:500}}>
              Temple tours, family trips & nature escapes across Karnataka and beyond {"\u2014"} safe, comfortable, and budget-friendly.
            </p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
              <button onClick={()=>setPage("packages")} style={{background:"linear-gradient(135deg,#1e3a8a,#2563eb)",color:"#fff",border:"none",borderRadius:14,padding:"15px 32px",fontWeight:700,fontSize:16,cursor:"pointer",boxShadow:"0 8px 28px rgba(30,58,138,.5)",transition:"all .3s",fontFamily:"Poppins,sans-serif"}}>View Packages {"\u2192"}</button>
              <a href={"https://wa.me/"+WA+"?text=Hello! I want to plan a tour."} target="_blank" rel="noopener noreferrer"
                style={{background:C.green,color:"#fff",borderRadius:14,padding:"15px 32px",fontWeight:700,fontSize:16,textDecoration:"none",display:"inline-flex",alignItems:"center",gap:8,boxShadow:"0 8px 28px rgba(37,211,102,.4)",fontFamily:"Poppins,sans-serif"}}>
                <WAIcon sz={18}/>Plan My Trip
              </a>
            </div>
            <div style={{display:"flex",gap:40,marginTop:52,flexWrap:"wrap"}}>
              {[["500+","Happy Travelers"],["50+","Tour Packages"],["2+","Years Serving"]].map(([n,l])=>(
                <div key={l}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:900,color:"#fbbf24",lineHeight:1}}>{n}</div>
                  <div style={{color:"rgba(255,255,255,.65)",fontSize:13,marginTop:3}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
      </section>

      {/* -- FLEET STRIP -- */}
      <section style={{background:C.blue}}>
        <div style={{maxWidth:1280,margin:"0 auto",display:"flex",flexWrap:"wrap",width:"100%",boxSizing:"border-box"}}>
          {[["Car","4 Seater AC"],["Tempo Traveller","12 Seater AC"],["Mini Bus","20 Seater"],["Full Bus","50+ Seater"]].map(([nm,sub],i)=>(
            <div key={nm} style={{flex:"1 1 180px",padding:"18px 24px",borderRight:i<3?"1px solid rgba(255,255,255,.15)":"none",display:"flex",alignItems:"center",gap:12}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3"/><rect x="9" y="11" width="14" height="10" rx="2"/><circle cx="12" cy="21" r="1"/><circle cx="20" cy="21" r="1"/></svg>
              <div>
                <div style={{color:"#fff",fontWeight:700,fontSize:14}}>{nm}</div>
                <div style={{color:"rgba(255,255,255,.5)",fontSize:12}}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -- CATEGORIES -- */}
      <section style={{padding:"88px 24px",background:C.bg}}>
        <div style={{maxWidth:1280,margin:"0 auto",width:"100%",boxSizing:"border-box"}}>
          <div style={{textAlign:"center",marginBottom:52}}>
            <div style={{color:C.orange,fontWeight:700,fontSize:12,letterSpacing:"3px",textTransform:"uppercase",marginBottom:10}}>What We Offer</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:C.textDark,margin:0}}>Explore by Category</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:22}}>
            {CATS.map(c=>(
              <div key={c.label}
                onClick={()=>{setPage("packages");}}
                style={{position:"relative",height:300,borderRadius:20,overflow:"hidden",cursor:"pointer",boxShadow:"0 4px 20px rgba(0,0,0,.12)"}}
                onMouseEnter={e=>{e.currentTarget.querySelector(".ci").style.transform="scale(1.08)";e.currentTarget.querySelector(".co").style.background="rgba(0,0,0,.55)";}}
                onMouseLeave={e=>{e.currentTarget.querySelector(".ci").style.transform="scale(1)";e.currentTarget.querySelector(".co").style.background="rgba(0,0,0,.38)";}}>
                <img className="ci" src={catImgs[c.label]} alt={c.label} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",transition:"transform .5s ease"}}/>
                <div className="co" style={{position:"absolute",inset:0,background:"rgba(0,0,0,.38)",transition:"background .3s"}}/>
                <div style={{position:"absolute",inset:0,padding:26,display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:800,color:"#fff",marginBottom:4}}>{c.label}</div>
                  <div style={{color:"rgba(255,255,255,.8)",fontSize:14}}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- FEATURED PACKAGES -- */}
      <section style={{padding:"88px 24px",background:"#fff"}}>
        <div style={{maxWidth:1280,margin:"0 auto",width:"100%",boxSizing:"border-box"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:44,flexWrap:"wrap",gap:16}}>
            <div>
              <div style={{color:C.orange,fontWeight:700,fontSize:12,letterSpacing:"3px",textTransform:"uppercase",marginBottom:10}}>Handpicked</div>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:C.textDark,margin:0}}>Featured Packages</h2>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {["All","Temple","Nature","Family"].map(f=>(
                <button key={f} onClick={()=>setCat(f)} style={{background:cat===f?C.blue:"#f1f5f9",color:cat===f?"#fff":C.textMid,border:"none",borderRadius:10,padding:"8px 18px",fontWeight:600,fontSize:14,cursor:"pointer",transition:"all .2s",fontFamily:"Poppins,sans-serif"}}>{f}</button>
              ))}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:24}}>
            {filtered.map(pkg=>(
              <PkgCard key={pkg.id} pkg={pkg} onClick={()=>{setPkg(pkg);setPage("detail");window.scrollTo(0,0);}}/>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:44}}>
            <button onClick={()=>setPage("packages")} style={{background:"transparent",color:C.blue,border:"2px solid "+C.blue,borderRadius:12,padding:"13px 38px",fontWeight:700,fontSize:15,cursor:"pointer",fontFamily:"Poppins,sans-serif"}}>View All Packages {"\u2192"}</button>
          </div>
        </div>
      </section>

      {/* -- WHY US -- */}
      <section style={{padding:"88px 24px",background:"linear-gradient(135deg,#0f1d3d 0%,#1e3a8a 50%,#0d3320 100%)"}}>
        <div style={{maxWidth:1280,margin:"0 auto",width:"100%",boxSizing:"border-box"}}>
          <div style={{textAlign:"center",marginBottom:56}}>
            <div style={{color:"#fbbf24",fontWeight:700,fontSize:12,letterSpacing:"3px",textTransform:"uppercase",marginBottom:10}}>Our Promise</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:"#fff",margin:0}}>Why Hari Tours?</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:20}}>
            {[
              {img:IMG_FAMILY_LAKE,title:"Safe & Reliable",desc:"Well-maintained fleet, verified drivers"},
              {img:IMG_TEMPLE,title:"Best Value",desc:"Transparent pricing, zero hidden costs"},
              {img:IMG_GUIDE,title:"Expert Planning",desc:"Day-wise itineraries & curated stays"},
              {img:IMG_CANYON,title:"Always Available",desc:"Call or WhatsApp, we respond fast"},
              {img:IMG_FAMILY_TRACK,title:"Complete Fleet",desc:"Cars to 50+ seater AC buses"},
              {img:IMG_MOUNTAIN,title:"Repeat Trusted",desc:"80%+ customers return to us"},
            ].map(({img,title,desc})=>(
              <div key={title} style={{background:"rgba(255,255,255,.07)",borderRadius:16,overflow:"hidden",border:"1px solid rgba(255,255,255,.1)",textAlign:"center"}}>
                <div style={{height:100,overflow:"hidden"}}>
                  <img src={img} alt={title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
                <div style={{padding:"16px 14px"}}>
                  <div style={{color:"#fff",fontWeight:700,fontSize:14,marginBottom:5}}>{title}</div>
                  <div style={{color:"rgba(255,255,255,.55)",fontSize:12,lineHeight:1.6}}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- TESTIMONIALS -- */}
      <section style={{padding:"88px 24px",background:C.bg}}>
        <div style={{maxWidth:1280,margin:"0 auto",width:"100%",boxSizing:"border-box"}}>
          <div style={{textAlign:"center",marginBottom:52}}>
            <div style={{color:C.orange,fontWeight:700,fontSize:12,letterSpacing:"3px",textTransform:"uppercase",marginBottom:10}}>Reviews</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:C.textDark,margin:0}}>What Travelers Say</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:22}}>
            {TESTIMONIALS.map((t,i)=>(
              <div key={i} style={{background:"#fff",borderRadius:18,padding:28,boxShadow:"0 2px 16px rgba(0,0,0,.07)",border:"1px solid #f1f5f9"}}>
                <div style={{marginBottom:14}}><Stars n={t.rating}/></div>
                <p style={{color:C.textMid,fontSize:14,lineHeight:1.8,marginBottom:18,fontStyle:"italic"}}>"{t.text}"</p>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:44,height:44,borderRadius:"50%",background:t.col,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:15}}>{t.ini}</div>
                  <div>
                    <div style={{fontWeight:700,color:C.textDark,fontSize:14}}>{t.name}</div>
                    <div style={{color:"#9ca3af",fontSize:12}}>{"\u{1F4CD}"} {t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- ENQUIRY FORM -- */}
      <section style={{padding:"88px 24px",background:"#fff"}}>
        <div style={{maxWidth:760,margin:"0 auto",width:"100%",boxSizing:"border-box"}}>
          <div style={{textAlign:"center",marginBottom:44}}>
            <div style={{color:C.orange,fontWeight:700,fontSize:12,letterSpacing:"3px",textTransform:"uppercase",marginBottom:10}}>Get In Touch</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,4vw,38px)",fontWeight:900,color:C.textDark,margin:"0 0 10px"}}>Plan Your Trip Today</h2>
            <p style={{color:C.textLight,fontSize:15,margin:0}}>Fill the form {"\u2014"} we reply instantly on WhatsApp</p>
          </div>
          {sent?(
            <div style={{background:"linear-gradient(135deg,#25d366,#128c7e)",borderRadius:18,padding:"44px 24px",textAlign:"center"}}>
              <div style={{color:"#fff",fontWeight:800,fontSize:20,marginBottom:8}}>Enquiry sent on WhatsApp! {"\u{1F389}"}</div>
              <div style={{color:"rgba(255,255,255,.85)",fontSize:14}}>Our team will reply within 10 minutes.</div>
            </div>
          ):(
            <div style={{background:C.bg,borderRadius:22,padding:"40px 36px",border:"1px solid #e5e7eb"}}>
              <form onSubmit={submitForm}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                  {[
                    {key:"name",label:"Full Name *",type:"text",ph:"Your full name",req:true,span:1},
                    {key:"phone",label:"Phone Number *",type:"tel",ph:"+91 9876543210",req:true,span:1},
                    {key:"date",label:"Travel Date *",type:"date",req:true,span:1},
                    {key:"people",label:"No. of Travelers *",type:"number",ph:"e.g. 4",req:true,span:1},
                    {key:"pickup",label:"Pickup Location",type:"text",ph:"Your city / area",span:2},
                  ].map(f=>(
                    <div key={f.key} style={{gridColumn:"span "+f.span}}>
                      <label style={{fontSize:12,fontWeight:600,color:C.textMid,display:"block",marginBottom:5}}>{f.label}</label>
                      <input type={f.type} placeholder={f.ph||""} required={f.req||false}
                        value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})}
                        style={{width:"100%",padding:"12px 14px",border:"2px solid "+C.border,borderRadius:10,fontSize:14,boxSizing:"border-box",outline:"none",fontFamily:"Poppins,sans-serif",background:"#fff"}}
                        onFocus={e=>e.target.style.borderColor=C.blue}
                        onBlur={e=>e.target.style.borderColor=C.border}/>
                    </div>
                  ))}
                  <div style={{gridColumn:"span 2"}}>
                    <label style={{fontSize:12,fontWeight:600,color:C.textMid,display:"block",marginBottom:5}}>Package / Destination Interest</label>
                    <textarea rows={3} placeholder="Which destination or package are you interested in?"
                      value={form.msg} onChange={e=>setForm({...form,msg:e.target.value})}
                      style={{width:"100%",padding:"12px 14px",border:"2px solid "+C.border,borderRadius:10,fontSize:14,boxSizing:"border-box",outline:"none",resize:"vertical",fontFamily:"Poppins,sans-serif",background:"#fff"}}
                      onFocus={e=>e.target.style.borderColor=C.blue}
                      onBlur={e=>e.target.style.borderColor=C.border}/>
                  </div>
                </div>
                <button type="submit" style={{width:"100%",marginTop:18,background:C.green,color:"#fff",border:"none",borderRadius:13,padding:"15px",fontWeight:800,fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:10,fontFamily:"Poppins,sans-serif",boxShadow:"0 4px 20px rgba(37,211,102,.4)"}}>
                  <WAIcon sz={20}/>Send Enquiry via WhatsApp
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* -- CONTACT STRIP -- */}
      <section style={{background:C.dark,padding:"32px 24px"}}>
        <div style={{maxWidth:1280,margin:"0 auto",display:"flex",justifyContent:"center",gap:"clamp(20px,5vw,56px)",flexWrap:"wrap",alignItems:"center",width:"100%",boxSizing:"border-box"}}>
          {PHONES.map(n=>(
            <a key={n} href={"tel:"+n.replace(/\s/g,"")} style={{display:"flex",alignItems:"center",gap:10,color:"#fff",textDecoration:"none",fontWeight:700,fontSize:16,fontFamily:"Poppins,sans-serif"}}>
              <div style={{width:34,height:34,borderRadius:"50%",background:C.blue,display:"flex",alignItems:"center",justifyContent:"center"}}><PhoneIcon/></div>
              {n}
            </a>
          ))}
        </div>
      </section>

    </div>
  );
}


export default HomePage;

