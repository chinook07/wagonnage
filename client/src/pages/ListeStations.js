import { Contexte } from "../Contexte";
import {
  faCircle,
  faAnglesDown,
  faAnglesUp,
  faCircleArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useContext, useState } from "react";
import * as signaletique from "../images/indexImages";
import * as signaMetro from "../images/metro/indexImages";
import * as signaRem from "../images/rem/indexImages";
import * as signaTrains from "../images/trainExo/indexImages";
import installationsStations from "../donnees/installationsStations.json";
import Legende from "../comp/Legende";
import Rame from "./Rame";
import React from "react";
import styled from "styled-components";
import tempsMetro from "../donnees/tempsMetro.json";

const ListeStations = () => {
  const {
    lignesC1,
    dirChoisiC3,
    stationsC4,
    setStations,
    sortiesC5,
    setSorties,
  } = useContext(Contexte);

  const [montrerLegende, setMontrerLegende] = useState(false);

  useEffect(() => {
    if (dirChoisiC3 === undefined || !lignesC1) return;
    setStations(lignesC1.stations.map((station) => Object.keys(station)[0]));
  }, [dirChoisiC3, lignesC1, setStations]);

  const toggleLegende = () => setMontrerLegende((prev) => !prev);

  const possedeAscenseur = (arret) =>
    lignesC1.ascenseur.some((element) => Object.hasOwn(element, arret));
  if (stationsC4 === undefined) {
    return lignesC1 ? (
      <Instructions>
        <FontAwesomeIcon icon={faCircleArrowRight} />
        <span> Choisissez votre direction.</span>
      </Instructions>
    ) : null;
  }
  const stationsOrdonnees =
    dirChoisiC3 === 1 ? stationsC4 : [...stationsC4].reverse();

  const intervalles = tempsMetro[lignesC1.ligne][dirChoisiC3];

  const indexActuel = stationsOrdonnees.findIndex(
    (station) => station === sortiesC5,
  );

  const tempsTransport =
    indexActuel > 0
      ? intervalles.slice(0, indexActuel).reduceRight((acc, nombre) => {
          acc.unshift(nombre + (acc[0] || 0));
          return acc;
        }, [])
      : [];

  const imagesPicto = {
    metro: signaMetro,
    rem: signaRem,
    trainExo: signaTrains,
    signaletique: signaletique,
  };

  return (
    <Container>
      <MontreLegende>
        <button onClick={toggleLegende}>
          <span>{montrerLegende ? "Cacher" : "Montrer"} légende </span>
          <FontAwesomeIcon icon={montrerLegende ? faAnglesUp : faAnglesDown} />
        </button>
        {montrerLegende && <Legende />}
      </MontreLegende>
      {stationsOrdonnees.map((arret, index) => (
        <React.Fragment key={index}>
          <ProchaineStation
            disabled={index === 0}
            onClick={() => setSorties(arret)}
          >
            <Ruban $couleur={lignesC1.hex}>
              <CercleStation
                icon={faCircle}
                $couleur={sortiesC5 === arret && "var(--c0)"}
              />
              {sortiesC5 !== undefined && index < tempsTransport.length && (
                <TempsParcours aria-label="nombre de minutes avant destination">
                  {tempsTransport[index]}'
                </TempsParcours>
              )}
            </Ruban>
            <NomStation
              $poids={
                index === stationsOrdonnees.length - 1 ? "bold" : "normal"
              }
            >
              {arret}
            </NomStation>
            <Installations>
              {possedeAscenseur(arret) && (
                <img
                  alt="accessible en fauteuil roulant"
                  src={signaletique.fauteuil}
                />
              )}
              {installationsStations.map(({ propriete, image, alt, dossier }) =>
                lignesC1.installations[propriete]?.includes(arret) ? (
                  <img key={propriete} alt={alt} src={imagesPicto[dossier][image]} />
                ) : null,
              )}
            </Installations>
          </ProchaineStation>
          {sortiesC5 === arret && <Rame />}
        </React.Fragment>
      ))}
    </Container>
  );
};

const Instructions = styled.section`
  font-size: large;
  font-weight: bold;
`;

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 100%;
`;

const MontreLegende = styled.div`
  width: fit-content;
  button {
    width: 100%;
  }
`;

const ProchaineStation = styled.button`
  background-color: initial;
  cursor: pointer;
  display: flex;
  font-size: medium;
  padding: 0;
  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
  &:hover {
    background-color: var(--c1);
  }
  &:last-child span:first-child {
    border-radius: 0 0 50px 50px;
  }
`;

// gauche

const Ruban = styled.span`
  align-items: center;
  background-color: ${({ $couleur }) => $couleur};
  display: flex;
  color: var(--c2);
  justify-content: center;
  width: 30px;
  @media screen and (max-width: 395px) {
    width: 20px;
  }
`;

const CercleStation = styled(FontAwesomeIcon)`
  color: ${({ $couleur }) => $couleur};
  font-size: 1.4rem;
  @media screen and (max-width: 395px) {
    font-size: 1rem;
  }
`;

const TempsParcours = styled.span`
  color: var(--c0);
  font-size: small;
  font-weight: bold;
  position: absolute;
  @media screen and (max-width: 395px) {
    font-size: x-small;
  }
`;

// milieu

const NomStation = styled.span`
  align-self: center;
  color: var(--c2);
  font-weight: ${({ $poids }) => $poids};
  padding: 10px;
  svg {
    margin-left: 5px;
  }
  @media screen and (max-width: 395px) {
    font-size: small;
  }
`;

// droite

const Installations = styled.span`
  align-self: center;
  img {
    width: 25px;
    @media screen and (max-width: 395px) {
      width: 22px;
    }
  }
`;

export default ListeStations;
