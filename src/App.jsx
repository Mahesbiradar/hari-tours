import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WAFab from "./components/WAFab";
import HomePage from "./pages/HomePage";
import PackagesPage from "./pages/PackagesPage";
import DetailPage from "./pages/DetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [page,setPage] = useState("home");
  const [pkg,setPkg] = useState(null);
  useEffect(()=>{window.scrollTo({top:0,behavior:"smooth"});},[page]);
  return (
    <div style={{fontFamily:"Poppins,sans-serif",width:"100%",maxWidth:"100%",overflowX:"hidden"}}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      <Navbar page={page} setPage={setPage}/>
      {page==="home"    &&<HomePage     setPage={setPage} setPkg={setPkg}/>}
      {page==="packages"&&<PackagesPage setPage={setPage} setPkg={setPkg}/>}
      {page==="detail"  &&<DetailPage   pkg={pkg}        setPage={setPage}/>}
      {page==="about"   &&<AboutPage/>}
      {page==="contact" &&<ContactPage/>}
      {page!=="detail"  &&<Footer setPage={setPage}/>}
      <WAFab/>
    </div>
  );
}

