// Eksporterer en konstant kalt 'links' som holder navigasjonsstrukturen
export const links = [
  {
    // Hovedmeny: Solsystemet
    name: "Solar System",
    submenu: true, // Angir at denne menyen har en dropdown/undermeny
    sublinks: [
      {
        // Undermeny: Planeter
        Head: "Planets",
        sublink: [
          { name: "Sun", link: "/" },
          { name: "Mercury", link: "/" },
          { name: "Venus", link: "/" },
          { name: "Earth", link: "/" },
          { name: "Mars", link: "/" },
          { name: "Jupiter", link: "/" },
          { name: "Saturn", link: "/" },
          { name: "Uranus", link: "/" },
          { name: "Neptune", link: "/" },
        ],
      },
      {
        // Undermeny: Dvergplaneter
        Head: "Dwarf Planets",
        sublink: [
          { name: "Pluto", link: "/" },
          { name: "Eris", link: "/" },
          { name: "Ceres", link: "/" },
          { name: "Haumea", link: "/" },
          { name: "Makemake", link: "/" },
        ],
      },
      {
        // Undermeny: Asteroider
        Head: "Asteroids",
        sublink: [
          { name: "Ceres", link: "/" },
          { name: "Vesta", link: "/" },
          { name: "Pallas", link: "/" },
          { name: "Eros", link: "/" },
          { name: "Bennu", link: "/" },
        ],
      },
      {
        // Undermeny: Komet
        Head: "Comets",
        sublink: [
          { name: "Halley’s Comet", link: "/" },
          { name: "Hale–Bopp", link: "/" },
          { name: "Swift–Tuttle", link: "/" },
          { name: "Shoemaker–Levy 9", link: "/" },
          { name: "67P/Churyumov", link: "/" },
        ],
      },
    ],
  },

  {
    // Hovedmeny: Teleskoper
    name: "Telescopes",
    submenu: true, // Angir at denne menyen har en dropdown/undermeny
    sublinks: [
      {
        // Undermeny: Refraktorteleskoper
        Head: "Refractor",
        sublink: [
          { name: "Yerkes", link: "/" },
          { name: "Lick", link: "/" },
          { name: "Zeiss", link: "/" },
          { name: "Meade", link: "/" },
          { name: "Orion AstroView", link: "/" },
        ],
      },
      {
        // Undermeny: Reflektorteleskoper
        Head: "Reflectors",
        sublink: [
          { name: "Herschel", link: "/" },
          { name: "Palomar", link: "/" },
          { name: "Mount Wilson", link: "/" },
          { name: "Orion SkyQuest", link: "/" },
          { name: "Newtonian", link: "/" },
        ],
      },
      {
        // Undermeny: Cassegrain-teleskoper
        Head: "Cassegrains",
        sublink: [
          { name: "Celestron", link: "/" },
          { name: "Meade LX200", link: "/" },
          { name: "Vixen VC200L", link: "/" },
          { name: "Takahashi", link: "/" },
          { name: "Orion", link: "/" },
        ],
      },
    ],
  },
];

