import React from "react"; // Importerer React, nødvendig for å lage komponenter

const Button = () => {
  // Enkel knapp-komponent som kan brukes i navbar eller andre steder
  return (
    // <button> element med Tailwind CSS-klasser for styling
    <button className="bg-primary text-white px-6 py-2 rounded-[0%]">
      {/* Tekst som vises på knappen */}
      Get Started
    </button>
  );
};

export default Button; // Eksporterer Button-komponenten slik at den kan brukes andre steder
