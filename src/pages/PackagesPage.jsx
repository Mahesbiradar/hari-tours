import { useState } from "react";
import { PACKAGES, C, IMG_CANYON } from "../data/data";
import PkgCard from "../components/PkgCard";

function PackagesPage({setPage,setPkg}) {
  const [filters,setFilters] = useState({cat:"All",dur:"All",bud:"All"});
  const [search,setSearch] = useState("");

  const filtered = PACKAGES.filter(p=>{
    const cm=filters.cat==="All"||p.cat===filters.cat;
    const dm=filters.dur==="All"||(filters.dur==="1-2"?p.days<=2:filters.dur==="3-4"?p.days<=4:p.days>=5);
    const bm=filters.bud==="All"||(filters.bud==="low"?p.price<7000:filters.bud==="mid"?p.price<12000:p.price>=12000);
    const sm=p.title.toLowerCase().includes(search.toLowerCase())||p.dest.toLowerCase().includes(search.toLowerCase());
    return cm&&dm&&bm&&sm;
  });

  return (
    <div style={{paddingTop:68,background:C.bg,minHeight:"100vh",fontFamily:"Poppins,sans-serif",width:"100%",maxWidth:"100%",overflowX:"hidden"}}>
      <div style={{height:260,position:"relative",overflow:"hidden",width:"100%"}}>
        <img src={IMG_CANYON} alt="packages" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <div style={{position:"absolute",inset:0,background:"rgba(10,20,60,.75)"}}/>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,5vw,48px)",fontWeight:900,color:"#fff",marginBottom:10}}>All Tour Packages</h1>
          <p style={{color:"rgba(255,255,255,.8)",fontSize:16,margin:0}}>Discover the perfect trip for you and your family</p>
        </div>
      </div>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"32px 24px",width:"100%",boxSizing:"border-box"}}>
        <div style={{background:"#fff",borderRadius:16,padding:20,marginBottom:28,boxShadow:"0 2px 12px rgba(0,0,0,.07)",display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div style={{flex:1,minWidth:180}}>
            <label style={{fontSize:11,fontWeight:700,color:C.textLight,textTransform:"uppercase",letterSpacing:"1px",display:"block",marginBottom:5}}>Search</label>
            <input type="text" placeholder="Destination or package..." value={search} onChange={e=>setSearch(e.target.value)}
              style={{width:"100%",padding:"10px 14px",border:"2px solid "+C.border,borderRadius:9,fontSize:14,boxSizing:"border-box",outline:"none",fontFamily:"Poppins,sans-serif"}}/>
          </div>
          {[
            {key:"cat",label:"Category",opts:[["All","All"],["Temple","Temple"],["Nature","Nature"],["Family","Family"]]},
            {key:"dur",label:"Duration",opts:[["All","Any Duration"],["1-2","1-2 Days"],["3-4","3-4 Days"],["5+","5+ Days"]]},
            {key:"bud",label:"Budget",opts:[["All","Any Budget"],["low","Under \u20B97k"],["mid","\u20B97k-\u20B912k"],["high","\u20B912k+"]]},
          ].map(f=>(
            <div key={f.key} style={{minWidth:140}}>
              <label style={{fontSize:11,fontWeight:700,color:C.textLight,textTransform:"uppercase",letterSpacing:"1px",display:"block",marginBottom:5}}>{f.label}</label>
              <select value={filters[f.key]} onChange={e=>setFilters({...filters,[f.key]:e.target.value})}
                style={{width:"100%",padding:"10px 14px",border:"2px solid "+C.border,borderRadius:9,fontSize:14,outline:"none",cursor:"pointer",fontFamily:"Poppins,sans-serif"}}>
                {f.opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}
              </select>
            </div>
          ))}
        </div>
        <p style={{marginBottom:20,color:C.textLight,fontSize:14}}><strong style={{color:C.textDark}}>{filtered.length}</strong> packages found</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:22}}>
          {filtered.map(pkg=>(
            <PkgCard key={pkg.id} pkg={pkg} onClick={()=>{setPkg(pkg);setPage("detail");window.scrollTo(0,0);}}/>
          ))}
        </div>
        {filtered.length===0&&(
          <div style={{textAlign:"center",padding:"72px 20px"}}>
            <div style={{fontSize:56,marginBottom:14}}>{"\u{1F50D}"}</div>
            <div style={{fontWeight:700,fontSize:18,color:C.textDark}}>No packages found</div>
            <div style={{color:"#9ca3af",marginTop:6}}>Try adjusting your filters</div>
          </div>
        )}
      </div>
    </div>
  );
}


export default PackagesPage;

