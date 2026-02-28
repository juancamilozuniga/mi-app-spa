import { BrowserRouter, Routes, Route } from "react-router-dom";
import Soporte from "./Servicios";
import Servicios from "./Servicios";
import Portafolio from "./Portafolio";
import Home from "./Home";
import Navbar from "./Navbar";


function App() {
  return (

      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/Soporte" element={<Soporte />} />
        <Route path="Portafolio" element={<Portafolio/>} />
        <Route path="/Servicios" element={<Servicios/>} />
        
      </Routes>
    </BrowserRouter>

    

  );
};

export default App;