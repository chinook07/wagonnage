import { Contexte } from "../Contexte";
import { ExternalLink } from "react-external-link";
import {
  faCircle,
  faCircleArrowRight,
  faElevator,
  faRightLeft,
  faStairs,
  faUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useContext } from "react";
import * as signaletique from "../images/indexImages";
import pagesMetro from "../donnees/pagesMetro.json";
import pagesRem from "../donnees/pagesRem.json";
import plansQuartier from "../donnees/plansQuartier.json";
import React from "react";
import styled from "styled-components";

const couleurCercle = [
  { ligne: "1", couleur: "u1" },
  { ligne: "2", couleur: "u2" },
  { ligne: "4", couleur: "u4" },
  { ligne: "5", couleur: "u5" },
];

const Rame = () => {
  const {
    lignesC1,
    setDirChoisi,
    dirChoisiC3,
    sortiesC5,
    portesC6,
    setPortes,
    porteAscC7,
    setPorteAsc,
    debarqueGaucheC8,
    setDebarqueGauche,
    escRoulantsC9,
    setEscRoulants,
  } = useContext(Contexte);

  console.log(lignesC1);

  useEffect(() => {
    if (sortiesC5 === undefined || !lignesC1) return;

    const vraiDirection = dirChoisiC3 === 0 ? 1 : 0;
    const station = lignesC1.stations.find((element) =>
      Object.hasOwn(element, sortiesC5),
    );
    if (!station) return;

    const donneesPourC6 = station[sortiesC5][vraiDirection];
    setPortes(Array.isArray(donneesPourC6) ? donneesPourC6 : [donneesPourC6]);
    const porteDelAsc = lignesC1.ascenseur.find((station) =>
      Object.hasOwn(station, sortiesC5),
    );
    setPorteAsc(porteDelAsc?.[sortiesC5]?.[vraiDirection]);
    setDebarqueGauche(lignesC1.mauvaisSens[vraiDirection].includes(sortiesC5));
    const escRoulants = lignesC1.escRoulants?.find((station) =>
      Object.hasOwn(station, sortiesC5),
    );
    const donneesEscRoulants = escRoulants?.[sortiesC5]?.[vraiDirection];
    setEscRoulants(
      Array.isArray(donneesEscRoulants)
        ? donneesEscRoulants
        : donneesEscRoulants != null
          ? [donneesEscRoulants]
          : [],
    );
  }, [
    sortiesC5,
    lignesC1,
    dirChoisiC3,
    setPortes,
    setPorteAsc,
    setDebarqueGauche,
    setEscRoulants,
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
    lignesC1.voitures === 4 ? 4 : lignesC1.sigle === "5" ? 6 : 9;

  const numerosVoitures = Array.from(
    { length: nombreVoitures },
    (_, index) => nombreVoitures - index,
  );

  const porteAvecSortie = (num) => {
    return (
      portesC6?.some(
        (porte) =>
          porte != null &&
          (typeof porte === "number" ? porte === num : porte.voiture === num),
      ) ?? false
    );
  };

  const urlPageMetro = pagesMetro.find(
    (station) => station.station === sortiesC5,
  );
  const urlPlanQuartier = plansQuartier.find(
    (station) => station.station === sortiesC5,
  );

  const urlPageRem = pagesRem.find((station) => station.station === sortiesC5);

  console.log(escRoulantsC9);

  return (
    <Container>
      <table aria-hidden="true">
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
                {escRoulantsC9?.some((esc) =>
                  typeof esc === "number" ? esc === num : esc.voiture === num,
                ) && (
                  <EscRoul
                    alt=""
                    src={signaletique.escRoul}
                    $senssortie={debarqueGaucheC8 ? "-1" : "1"}
                  />
                )}
                {porteAvecSortie(num) && (
                  <SortieGauche
                    icon={faStairs}
                    $senssortie={debarqueGaucheC8 ? "-1" : "1"}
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
                  {index > 0 && (portesC6.length === 2 ? " et " : ", ")}
                  <span>{porte}</span>
                </React.Fragment>
              ))
            ) : (
              <span>{portesC6[0]}</span>
            )}
          </li>
        </ul>
      )}
      {escRoulantsC9?.length > 0 && (
        <>
          <p>Accès par escalier roulant</p>
          <ul>
            {escRoulantsC9[0]?.sortie ? (
              Object.entries(
                escRoulantsC9.reduce((groupes, escalier) => {
                  if (!escalier?.sortie) return groupes;

                  if (!groupes[escalier.sortie]) {
                    groupes[escalier.sortie] = [];
                  }

                  groupes[escalier.sortie].push(escalier.voiture);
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
                          <span>{index === 0 ? "Ligne" : "ligne"} </span>
                          {bonneCouleur && (
                            <PictoLigne
                              aria-label={numero}
                              icon={faCircle}
                              $couleur={bonneCouleur.couleur}
                            />
                          )}
                          {terminus && (
                            <span>
                              {terminus.startsWith("et") ? " " : " ("}
                              {terminus}
                              {terminus.startsWith("et") ? "" : ")"}
                            </span>
                          )}
                        </React.Fragment>
                      );
                    })}

                    {destination && <span> {destination}</span>}
                    <span>
                      {" "}: voiture
                      {voitures.length > 1 ? "s " : " "}
                      {voitures.join(", ")}
                    </span>
                  </li>
                );
              })
            ) : (
              <li>
                Sortie par la voiture
                {escRoulantsC9.length > 1 ? "s " : " "}
                {escRoulantsC9.filter((esc) => esc !== null).join(", ")}
              </li>
            )}
          </ul>
        </>
      )}
      {portesC6[0] && portesC6[0].sortie && (
        <>
          <p>Accès par escalier seulement</p>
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
              );
            })}
          </ul>
        </>
      )}
      {porteAscC7 !== undefined && (
        <p>Accès vers l'ascenseur par la voiture {porteAscC7}</p>
      )}
      {debarqueGaucheC8 && (
        <PItalique>
          {lignesC1.voitures === 4
            ? "Les portes s'ouvriront sur le côté... gauche."
            : "Ouverture des portes de l'autre côté."}
        </PItalique>
      )}
      <Liens>
        <li>
          <ExternalLink
            href={lignesC1.voitures === 4 ? urlPageRem.url : urlPageMetro.url}
          >
            <span>Fiche informative</span>
            <FontAwesomeIcon icon={faUpRightFromSquare} />
          </ExternalLink>
        </li>
        {lignesC1.voitures !== 4 && (
          <li>
            <ExternalLink href={urlPlanQuartier.url}>
              <span>Plan du quartier</span>
              <FontAwesomeIcon icon={faUpRightFromSquare} />
            </ExternalLink>
          </li>
        )}
      </Liens>
      <button onClick={() => setDirChoisi(dirChoisiC3 === 0 ? 1 : 0)}>
        Inverser
      </button>
    </Container>
  );
};

const Container = styled.section`
  background-color: var(--c1);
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
      img {
        width: 21px;
      }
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

const EscRoul = styled.img`
  transform: scaleX(${({ $senssortie }) => $senssortie});
`;

const SortieGauche = styled(FontAwesomeIcon)`
  transform: scaleX(${({ $senssortie }) => $senssortie});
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
