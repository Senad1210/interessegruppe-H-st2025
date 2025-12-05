import React from "react"; // Importerer React for å kunne bruke JSX
import Button from "./components/Button"; // Importerer knapp-komponenten
import Navbar from "./components/Navbar/Navbar"; // Importerer navigasjonsmenyen

const App = () => {
  return (
    // Seksjon som fungerer som "Hero"-området på nettsiden
    <section
      className="h-screen bg-Hero bg-cover 
      font-[Poppins] md:bg-top bg-center"
    >
      {/* Navigasjonslinjen øverst på siden */}
      <Navbar />

      {/* Hovedinnholdet i Hero-seksjonen */}
      <div className="flex flex-col justify-center text-center items-center h-3/4">
        
        {/* Undertittel */}
        <h2 className="text-white text-2xl font-medium">
          Learn Astronomy
        </h2>

        {/* Hovedtittel */}
        <h1 className="md:text-5xl text-3xl text-white font-semibold py-5">
          Learn everything about astronomy here
        </h1>
      </div>
    </section>
  );
};

export default App; // Eksporterer App-komponenten som hovedkomponenten i prosjektet
