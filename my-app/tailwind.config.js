// Eksporterer Tailwind-konfigurasjonen slik at Tailwind kan bruke den
module.exports = {
  // Aktiverer JIT-modus (Just-In-Time) som bygger CSS raskere og mer effektivt
  mode: "jit",

  // Forteller Tailwind hvor i prosjektet den skal lete etter klasser
  // for å generere riktig CSS
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  // Tilpasser standardtemaet
  theme: {
    extend: {
      // Egendefinerte farger
      colors: {
        primary: "#000000", // Primærfargen brukt i knapper og hover-effekter
      },

      // Egne bakgrunnsbilder
      backgroundImage: {
        Hero: "url('assets/Hero.png')", // Brukes som hero-bildet i App.jsx
      },
    },
  },

  // Her kan du legge til Tailwind-plugins
  plugins: [],
};
