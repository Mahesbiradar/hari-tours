import { WA, C } from "../data/data";
import { WAIcon } from "./Icons";

function WAFab() {
  return <>
    <style>{`@keyframes wapulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}.wafab{animation:wapulse 2.5s ease-in-out infinite}.wafab:hover{animation:none;transform:scale(1.15)}`}</style>
    <a href={"https://wa.me/"+WA+"?text=Hello! I want to book a tour."} target="_blank" rel="noopener noreferrer"
      className="wafab"
      style={{position:"fixed",bottom:24,right:24,zIndex:9999,background:C.green,color:"#fff",width:60,height:60,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 6px 28px rgba(37,211,102,.6)",textDecoration:"none"}}>
      <WAIcon sz={28}/>
    </a>
  </>;
}


export default WAFab;

