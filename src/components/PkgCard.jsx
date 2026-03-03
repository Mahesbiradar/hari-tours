import { IMG_TEMPLE, IMG_FAMILY_LAKE, IMG_MOUNTAIN, C } from "../data/data";

function PkgCard({pkg,onClick}) {
  const imgSrc = pkg.img || (pkg.cat==="Temple"?IMG_TEMPLE:pkg.cat==="Family"?IMG_FAMILY_LAKE:IMG_MOUNTAIN);
  return (
    <div onClick={onClick}
      style={{background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:"0 2px 16px rgba(0,0,0,.08)",cursor:"pointer",border:"1px solid #f1f5f9",transition:"all .3s"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px)";e.currentTarget.style.boxShadow="0 16px 44px rgba(0,0,0,.15)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 2px 16px rgba(0,0,0,.08)";}}>
      <div style={{height:190,position:"relative",overflow:"hidden"}}>
        <img src={imgSrc} alt={pkg.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,transparent 40%,rgba(0,0,0,.5))"}}/>
        <div style={{position:"absolute",top:12,left:12,background:C.orange,color:"#fff",borderRadius:8,padding:"3px 12px",fontSize:12,fontWeight:700}}>{pkg.badge}</div>
        <div style={{position:"absolute",top:12,right:12,background:"rgba(0,0,0,.45)",color:"#fff",borderRadius:8,padding:"3px 12px",fontSize:12,fontWeight:600}}>{pkg.days} Days</div>
      </div>
      <div style={{padding:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
          <h3 style={{fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:17,color:C.textDark,lineHeight:1.3,margin:0,flex:1,minWidth:0}}>{pkg.title}</h3>
          <span style={{color:"#1e40af",fontSize:11,fontWeight:700,background:C.blueLight,padding:"2px 9px",borderRadius:6,whiteSpace:"nowrap",marginLeft:8}}>{pkg.cat}</span>
        </div>
        <div style={{color:C.textLight,fontSize:13,marginBottom:8}}>{"\u{1F4CD}"} {pkg.dest}</div>
        <p style={{color:"#4b5563",fontSize:13,lineHeight:1.7,marginBottom:16}}>{pkg.desc}</p>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:14,borderTop:"1px solid #f1f5f9"}}>
          <div>
            <div style={{fontSize:11,color:"#9ca3af"}}>Starting from</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:900,color:C.textDark}}>{"\u20B9"}{pkg.price.toLocaleString()}<span style={{fontSize:12,color:"#9ca3af",fontWeight:400}}>/person</span></div>
          </div>
          <button style={{background:"linear-gradient(135deg,#1e3a8a,#2563eb)",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"Poppins,sans-serif"}}>View {"\u2192"}</button>
        </div>
      </div>
    </div>
  );
}


export default PkgCard;

