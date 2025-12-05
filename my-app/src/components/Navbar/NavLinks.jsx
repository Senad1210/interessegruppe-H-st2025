import React, { useState } from "react"; // Importerer React og useState-hook for å håndtere komponentens interne state
import { Link } from "react-router-dom"; // Importerer Link for navigasjon uten full sideoppdatering
import { links } from "./MyLinks"; // Importerer menystruktur fra en ekstern fil

const NavLinks = () => {
  // State som holder styr på hvilken hovedmeny som er åpen
  const [heading, setHeading] = useState("");
  // State som holder styr på hvilken undermeny som er åpen (kun for mobil)
  const [subHeading, setSubHeading] = useState("");

  return (
    <>
      {/* Loop gjennom alle hovedmeny-linkene */}
      {links.map((link) => (
        <div key={link.name}>
          {/* Hovedlink-container */}
          <div className="px-3 text-left md:cursor-pointer group">
            {/* Klikkbar overskrift for hovedmenyen */}
            <h1
              className="py-7 flex justify-between items-center md:pr-0 pr-5 group"
              onClick={() => {
                // Åpner eller lukker hovedmenyen når brukeren klikker
                setHeading(heading === link.name ? "" : link.name);
                // Lukk undermeny når hovedmenyen endres
                setSubHeading("");
              }}
            >
              {link.name}

              {/* Mobilikon: viser pil opp/ned avhengig av state */}
              <span className="text-xl md:hidden">
                <ion-icon
                  name={heading === link.name ? "chevron-up" : "chevron-down"}
                ></ion-icon>
              </span>

              {/* Desktopikon: vises på desktop, roteres ved hover */}
              <span className="text-xl md:block hidden group-hover:rotate-180 group-hover:-mt-2">
                <ion-icon name="chevron-down"></ion-icon>
              </span>
            </h1>

            {/* Undermeny for desktop */}
            {link.submenu && (
              <div className="absolute top-20 hidden group-hover:md:block hover:md:block">
                <div className="py-3">
                  {/* Pilpeker som peker til hovedmenyen */}
                  <div className="w-4 h-4 left-3 absolute mt-1 bg-white rotate-45"></div>
                </div>

                {/* Selve undermenyen */}
                <div className="bg-white p-5 grid grid-cols-3 gap-10">
                  {/* Loop gjennom hver seksjon i undermenyen */}
                  {link.sublinks.map((sublink) => (
                    <div key={sublink.Head}>
                      {/* Seksjonstittel i undermenyen */}
                      <h1 className="text-lg font-semibold">{sublink.Head}</h1>

                      {/* Loop gjennom alle individuelle lenker i undermenyen */}
                      {sublink.sublink.map((item) => (
                        <li key={item.name} className="text-sm text-gray-600 my-2.5">
                          <Link to={item.link} className="hover:text-primary">
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>


          {/* Undermeny for mobil */}
          <div className={`${heading === link.name ? "md:hidden" : "hidden"}`}>
            {link.sublinks.map((sublink) => (
              <div key={sublink.Head}>
                {/* Klikkbar seksjonstittel for mobil */}
                <h1
                  onClick={() =>
                    // Åpner eller lukker denne undermenyen på mobil
                    setSubHeading(subHeading === sublink.Head ? "" : sublink.Head)
                  }
                  className="py-4 pl-7 font-semibold flex justify-between items-center pr-5"
                >
                  {sublink.Head}

                  {/* Mobilikon som viser pil opp/ned */}
                  <span className="text-xl inline">
                    <ion-icon
                      name={subHeading === sublink.Head ? "chevron-up" : "chevron-down"}
                    ></ion-icon>
                  </span>
                </h1>

                {/* Selve mobil-undermenyen, vises kun hvis valgt */}
                <div className={`${subHeading === sublink.Head ? "md:hidden" : "hidden"}`}>
                  {sublink.sublink.map((item) => (
                    <li key={item.name} className="py-3 pl-14">
                      <Link to={item.link}>{item.name}</Link>
                    </li>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      ))}
    </>
  );
};

export default NavLinks; // Eksporterer NavLinks-komponenten slik at den kan brukes andre steder
