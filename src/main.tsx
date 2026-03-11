import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Buffer } from 'buffer';
// import { BASE_URL } from "./config";
import "./assets/vendor/bootstrap/css/bootstrap.min.css";
import "./assets/vendor/swiper/swiper-bundle.min.css";
import "./assets/css/font-awesome.css";
import './assets/vendor/bootstrap-icons/bootstrap-icons.css'
import "./assets/vendor/menu/dropdown-effects/fade-down.css";
import "./assets/vendor/menu/webslidemenu.css";
import "./assets/vendor/dataTables.bootstrap5.min.css";



// CSS with BASE_URL
// import `${BASE_URL}assets/vendor/bootstrap/css/bootstrap.min.css`;
// import `${BASE_URL}assets/vendor/swiper/swiper-bundle.min.css`;
// import `${BASE_URL}assets/css/font-awesome.css`;
// import `${BASE_URL}assets/vendor/bootstrap-icons/bootstrap-icons.css`;
// import `${BASE_URL}assets/vendor/menu/dropdown-effects/fade-down.css`;
// import `${BASE_URL}assets/vendor/menu/webslidemenu.css`;
// import `${BASE_URL}assets/vendor/dataTables.bootstrap5.min.css`;
import App from "./App.tsx";

(window as any).Buffer = Buffer;
createRoot(document.getElementById('root')!).render(
  // basename="/memeradar/"
  <BrowserRouter basename="/bullbnb-solana-design/">
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>
);



