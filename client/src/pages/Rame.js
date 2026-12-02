import React from "react";
import styled from "styled-components";
import { ExternalLink } from "react-external-link";
import { useEffect, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightFromBracket,
  faElevator,
  faCircle,
  faCircleArrowRight,
  faUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { Contexte } from "../Contexte";
import pagesMetro from "../donnees/pagesMetro.json";
import plansQuartier from "../donnees/plansQuartier.json";
import pagesRem from "../donnees/pagesRem.json";

const Rame = () => {
  const {
    lignesC1,
    dirChoisiC3,
    sortiesC5,
    portesC6,
    setPortes,
    porteAscC7,
    setPorteAsc,
    debarqueGaucheC8,
    setDebarqueGauche,
  } = useContext(Contexte);
  //   console.log("C1", lignesC1);
  //   console.log("C5", sortiesC5);
  //   console.log("C6", portesC6);
  //   console.log("C7", porteAscC7);

  useEffect(() => {
    if (sortiesC5 === undefined || !lignesC1) return;

    const vraiDirection = dirChoisiC3 === 0 ? 1 : 0;
    const station = lignesC1.stations.find((element) =>
      Object.hasOwn(element, sortiesC5),
    );
    if (!station) return;

    let donneesPourC6 = station[sortiesC5][vraiDirection];
    // let tableauC6 = [];
    setPortes(Array.isArray(donneesPourC6) ? donneesPourC6 : [donneesPourC6]);
    // if (Array.isArray(donneesPourC6)) {
    //   setPortes(donneesPourC6);
    // } else {
    //   tableauC6.push(donneesPourC6);
    //   setPortes(tableauC6);
    // }
    let porteDelAsc = lignesC1.ascenseur.find((station) =>
      Object.hasOwn(station, sortiesC5),
    );
    setPorteAsc(porteDelAsc?.[sortiesC5]?.[vraiDirection]);
    setDebarqueGauche(lignesC1.mauvaisSens[vraiDirection].includes(sortiesC5));
  }, [
    sortiesC5,
    lignesC1,
    dirChoisiC3,
    setPortes,
    setPorteAsc,
    setDebarqueGauche,
  ]);

  if (sortiesC5 === undefined || portesC6 === undefined) {
    return dirChoisiC3 !== undefined ? (
      <Instructions>
        <FontAwesomeIcon icon={faCircleArrowRight} />
        <span> Choisissez votre destination.</span>
      </Instructions>
    ) : null;
  }

  const nombreVoitures =
    lignesC1.rame === "rem" ? 4 : lignesC1.sigle === "5" ? 6 : 9;

  const numerosVoitures = Array.from(
    { length: nombreVoitures },
    (_, index) => nombreVoitures - index,
  );

  const porteAvecSortie = (num) =>
    portesC6.some((porte) =>
      typeof porte === "number" ? porte === num : porte.voiture === num,
    );

  const couleurCercle = [
    { ligne: "1", couleur: "u1" },
    { ligne: "2", couleur: "u2" },
    { ligne: "4", couleur: "u4" },
    { ligne: "5", couleur: "u5" },
  ];

  console.log(sortiesC5, "sortie C5");
  const urlPageMetro = pagesMetro.find(
    (station) => station.station === sortiesC5
  );
  console.log(urlPageMetro);
  const urlPlanQuartier = plansQuartier.find(
    (station) => station.station === sortiesC5
  );
  console.log(urlPlanQuartier);

  const urlPageRem = pagesRem.find(
    (station) => station.station === sortiesC5
  );

  console.log(urlPageRem);

  return (
    <Container>
      <table>
        <thead>
          <tr>
            {numerosVoitures.map((num) => (
              <th key={num}>{num}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {numerosVoitures.map((num) => (
              <td key={num}>
                {porteAvecSortie(num) && (
                  <SortieGauche
                    icon={faArrowRightFromBracket}
                    $senssortie={debarqueGaucheC8 ? "180deg" : "0deg"}
                  />
                )}
                {porteAscC7 === num && <FontAwesomeIcon icon={faElevator} />}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      {typeof portesC6[0] === "number" && (
        <ul>
          <li>
            <span>Sortie par la voiture </span>
            {portesC6.length > 1 ? (
              portesC6.map((porte, index) => (
                <React.Fragment key={index}>
                  {portesC6.length === 2 && index !== 0 && <span> et </span>}
                  {portesC6.length > 2 && index !== 0 && <span>, </span>}
                  <span key={index}>{porte}</span>
                </React.Fragment>
              ))
            ) : (
              <span>{portesC6[0]}</span>
            )}
          </li>
        </ul>
      )}

      {portesC6[0] && portesC6[0].sortie && (
        <ul>
          {Object.entries(
            portesC6.reduce((groupes, sortie) => {
              if (!groupes[sortie.sortie]) {
                groupes[sortie.sortie] = [];
              }

              groupes[sortie.sortie].push(sortie.voiture);
              return groupes;
            }, {}),
          ).map(([sortie, voitures]) => {
            const lignes = [
              ...sortie.matchAll(
                /ligne\s*(\d+)\s*–\s*\w+(?:\s*\(([^)]*)\))?/gi,
              ),
            ];

            const destination = sortie
              .replace(/ligne\s*\d+\s*–\s*\w+(?:\s*\([^)]*\))?/gi, "")
              .replace(/,\s*/g, ", ")
              .trim();

            return (
              <li key={sortie}>
                {lignes.map((ligne, index) => {
                  const numero = ligne[1];
                  const terminus = ligne[2];

                  const bonneCouleur = couleurCercle.find(
                    (line) => line.ligne === numero,
                  );

                  return (
                    <React.Fragment key={`${numero}-${index}`}>
                      {index > 0 && ", "}
                      <span>{index === 0 ? "Ligne" : "ligne"} </span>
                      {bonneCouleur && (
                        <PictoLigne
                          aria-label={numero}
                          icon={faCircle}
                          $couleur={bonneCouleur.couleur}
                        />
                      )}
                      {terminus && (
                        <span>
                          {terminus.startsWith("et") ? " " : " ("}
                          {terminus}
                          {terminus.startsWith("et") ? "" : ")"}
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
                {destination && <span> {destination}</span>}
                <span> : voiture {voitures.join(", ")}</span>
              </li>
              // <li key={sortie}>
              //   {lignes.map((ligne, index) => {
              //     const bonneCouleur = couleurCercle.find(
              //       (line) => line.ligne === ligne,
              //     );

              //     return bonneCouleur ? (
              //       <React.Fragment key={`${ligne}-${index}`}>
              //         {index > 0 && ", "}
              //         <span>{index === 0 ? "Ligne" : "ligne"} </span>
              //         <PictoLigne
              //           icon={faCircle}
              //           $couleur={bonneCouleur.couleur}
              //         />
              //         {index === lignes.length - 1 && " "}
              //       </React.Fragment>
              //     ) : null;
              //   })}

              //   {destination && <span>{destination} </span>}
              //   <span>: {voitures.join(", ")}</span>
              // </li>
            );
          })}
        </ul>
      )}
      {porteAscC7 !== undefined && (
        <p>Accès vers l'ascenseur par la voiture {porteAscC7}</p>
      )}
      {debarqueGaucheC8 && (
        <PItalique>
          {lignesC1.rame === "rem"
            ? "Les portes s'ouvriront sur le côté... gauche."
            : "Ouverture des portes de l'autre côté."}
        </PItalique>
      )}
      <Liens>
        <li>
          <ExternalLink href={lignesC1.rame === "rem" ? urlPageRem.url : urlPlanQuartier.url}>
            <span>Fiche informative</span>
            <FontAwesomeIcon icon={faUpRightFromSquare} />
          </ExternalLink>
        </li>
        {lignesC1.rame !== "rem" && (
          <li>
            <ExternalLink href={urlPlanQuartier.url}>
              <span>Plan du quartier</span>
              <FontAwesomeIcon icon={faUpRightFromSquare} />
            </ExternalLink>
          </li>
        )}
      </Liens>
    </Container>
  );
};

const Container = styled.section`
  table {
    border: 2px solid var(--c2);
    border-radius: 10px 10px 0 0;
    margin: 0 auto;
  }
  thead tr th {
    padding: 5px;
    width: 25px;
  }
  tbody tr {
    vertical-align: top;
    td {
      border: 1px solid var(--c2);
    }
  }
  ul {
    list-style: none;
    padding: 0;
    text-align: center;
  }
  p {
    text-align: center;
  }
`;

const SortieGauche = styled(FontAwesomeIcon)`
  transform: rotate(${({ $senssortie }) => $senssortie});
`;

const PictoLigne = styled(FontAwesomeIcon)`
  color: var(--${(props) => props.$couleur});
`;

const PItalique = styled.p`
  font-style: italic;
`;

const Instructions = styled.section`
  font-size: large;
  font-weight: bold;
`;

const Liens = styled.ul`
  line-height: 1.5;
  a {
    color: var(--c2);
  }
`;

export default Rame;
