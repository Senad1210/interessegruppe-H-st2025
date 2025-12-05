import React from "react"; 
import ReactDOM from "react-dom/client"; // Importerer ReactDOM for å rendre React-appen i nettleseren
import App from "./App"; // Importerer hovedkomponenten i prosjektet
import "./index.css"; // Importerer globale CSS-stiler
import { BrowserRouter } from "react-router-dom"; // Importerer router for å håndtere navigasjon i appen

// Oppretter rot-elementet og renderer hele appen inni det
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter gjør at vi kan bruke <Link> og navigasjon i hele appen */}
    <BrowserRouter>
      <App /> {/* Hovedkomponenten som inneholder resten av innholdet */}
    </BrowserRouter>
  </React.StrictMode>
);
