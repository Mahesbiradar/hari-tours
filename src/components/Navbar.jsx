import { useState, useEffect } from "react";
import { LOGO, WA, C } from "../data/data";
import { WAIcon } from "./Icons";

function Navbar({page,setPage}) {
  const [scrolled,setScrolled] = useState(false);
  const [open,setOpen] = useState(false);
  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>40);
    window.addEventListener("scroll",fn);
    return ()=>window.removeEventListener("scroll",fn);
  },[]);
  const go=(p)=>{setPage(p);setOpen(false);window.scrollTo(0,0);};
  const links=[["home","Home"],["packages","Packages"],["about","About"],["contact","Contact"]];
  return (
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:500,background:scrolled?"rgba(255,255,255,.97)":"rgba(255,255,255,.94)",backdropFilter:"blur(18px)",boxShadow:scrolled?"0 2px 24px rgba(0,0,0,.10)":"0 1px 0 rgba(0,0,0,.06)",transition:"all .3s",fontFamily:"Poppins,sans-serif",overflowX:"clip"}}>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:68,width:"100%",boxSizing:"border-box",minWidth:0}}>
        <div onClick={()=>go("home")} style={{cursor:"pointer",flexShrink:0}}>
          <img src={LOGO} alt="Hari Tours" style={{height:52,objectFit:"contain",display:"block"}}/>
        </div>
        <div id="desk-links" style={{display:"flex",gap:4,alignItems:"center",minWidth:0}}>
          {links.map(([p,l])=>(
            <button key={p} onClick={()=>go(p)} style={{background:page===p?C.blue:"transparent",color:page===p?"#fff":C.textMid,border:"none",borderRadius:8,padding:"8px 18px",fontWeight:600,fontSize:14,cursor:"pointer",transition:"all .2s",fontFamily:"Poppins,sans-serif"}}>{l}</button>
          ))}
          <a href={"https://wa.me/"+WA} target="_blank" rel="noopener noreferrer"
            style={{background:C.green,color:"#fff",borderRadius:10,padding:"10px 18px",fontWeight:700,fontSize:13,textDecoration:"none",marginLeft:8,display:"flex",alignItems:"center",gap:6,boxShadow:"0 2px 12px rgba(37,211,102,.35)",fontFamily:"Poppins,sans-serif"}}>
            <WAIcon sz={14}/>WhatsApp Us
          </a>
        </div>
        <button id="ham-btn" onClick={()=>setOpen(!open)} style={{display:"none",background:"none",border:"none",cursor:"pointer",padding:4,flexDirection:"column",gap:5}}>
          {[0,1,2].map(i=>(
            <div key={i} style={{width:24,height:2,background:C.blue,borderRadius:2,transition:"all .3s",
              transform:open&&i===0?"rotate(45deg) translateY(7px)":open&&i===2?"rotate(-45deg) translateY(-7px)":"none",
              opacity:open&&i===1?0:1}}/>
          ))}
        </button>
      </div>
      {open&&(
        <div style={{background:"#fff",borderTop:"1px solid #f1f5f9",padding:"12px 20px 16px"}}>
          {links.map(([p,l])=>(
            <button key={p} onClick={()=>go(p)} style={{display:"block",width:"100%",textAlign:"left",background:page===p?C.blueLight:"transparent",color:page===p?C.blue:C.textMid,border:"none",borderRadius:8,padding:"12px 14px",fontWeight:600,fontSize:15,cursor:"pointer",marginBottom:4,fontFamily:"Poppins,sans-serif"}}>{l}</button>
          ))}
          <a href={"https://wa.me/"+WA} target="_blank" rel="noopener noreferrer"
            style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:C.green,color:"#fff",borderRadius:10,padding:"12px",fontWeight:700,fontSize:15,textDecoration:"none",marginTop:8,fontFamily:"Poppins,sans-serif"}}>
            <WAIcon sz={17}/>WhatsApp Us
          </a>
        </div>
      )}
      <style>{`@media(max-width:768px){#desk-links{display:none!important}#ham-btn{display:flex!important}}`}</style>
    </nav>
  );
}


export default Navbar;

