import { useEffect, useContext } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faWheelchair,
  faAnglesDown,
  faCircleArrowRight,
  faTrain,
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { Contexte } from "../Contexte";
import * as signaMetro from "../images/metro/indexImages";
import * as signaRem from "../images/rem/indexImages";
import * as signaTrains from "../images/trainExo/indexImages";
import * as signaletique from "../images/indexImages";

const ListeStations = () => {
  const {
    lignesC1,
    dirChoisiC3,
    stationsC4,
    setStations,
    sortiesC5,
    setSorties,
  } = useContext(Contexte);

  useEffect(() => {
    if (dirChoisiC3 === undefined || !lignesC1) return;
    const arrayStations = lignesC1.stations.map(
      (station) => Object.keys(station)[0],
    );
    setStations(arrayStations);
  }, [dirChoisiC3, lignesC1, setStations]);

  const choisirStation = (arret) => {
    setSorties(arret);
  };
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
  const stationDepart = stationsOrdonnees[0];

  console.log(lignesC1);

  return (
    <Container>
      <button disabled>
        <Ruban $couleur={lignesC1.hex[0]}>
          <FontAwesomeIcon icon={faCircle} />
        </Ruban>
        <NomStation>
          <span>{stationDepart} </span>
          <FontAwesomeIcon icon={faAnglesDown} />
        </NomStation>
        <Installations>
          {possedeAscenseur(stationDepart) && (
            <img
              alt="accessible en fauteuil roulant"
              src={signaletique.fauteuil}
            />
          )}
          {lignesC1.metro1?.includes(stationDepart) && (
            <img alt="métro 1" src={signaMetro.metro1} />
          )}
          {lignesC1.metro2?.includes(stationDepart) && (
            <img alt="métro 2" src={signaMetro.metro2} />
          )}
          {lignesC1.metro4?.includes(stationDepart) && (
            <img alt="métro 4" src={signaMetro.metro4} />
          )}
          {lignesC1.metro5?.includes(stationDepart) && (
            <img alt="métro 5" src={signaMetro.metro5} />
          )}
          {lignesC1.remA1?.includes(stationDepart) && (
            <img alt="métro 1" src={signaRem.remA1} />
          )}
          {lignesC1.remA3?.includes(stationDepart) && (
            <img alt="métro 2" src={signaRem.remA3} />
          )}
          {lignesC1.remA4?.includes(stationDepart) && (
            <img alt="métro 4" src={signaRem.remA4} />
          )}
          {lignesC1.train11?.includes(stationDepart) && (
            <img alt="train exo 11" src={signaTrains.train11} />
          )}
          {lignesC1.train12?.includes(stationDepart) && (
            <img alt="train exo 12" src={signaTrains.train12} />
          )}
          {lignesC1.train13?.includes(stationDepart) && (
            <img alt="train exo 13" src={signaTrains.train13} />
          )}
          {lignesC1.train14?.includes(stationDepart) && (
            <img alt="train exo 14" src={signaTrains.train14} />
          )}
          {lignesC1.train15?.includes(stationDepart) && (
            <img alt="train exo 15" src={signaTrains.train15} />
          )}
          {lignesC1.autobusExo?.includes(stationDepart) && (
            <img alt="terminus métropolitain" src={signaletique.autobusExo} />
          )}
          {lignesC1.autocar?.includes(stationDepart) && (
            <img alt="autocar interurbain" src={signaletique.autocar} />
          )}
          {lignesC1.navetteFluviale?.includes(stationDepart) && (
            <img alt="navette fluviale" src={signaletique.navetteFluviale} />
          )}
          {lignesC1.srb?.includes(stationDepart) && (
            <img alt="srb" src={signaletique.srb} />
          )}
          ,
          {lignesC1.stationnement?.includes(stationDepart) && (
            <img
              alt="stationnement incitatif"
              src={signaletique.stationnement}
            />
          )}
          {lignesC1.viaAmtrak?.includes(stationDepart) && (
            <img alt="train interurbain" src={signaletique.viaAmtrak} />
          )}
        </Installations>
      </button>
      {stationsOrdonnees.slice(1).map((arret, index) => (
        <ScrollLink
          key={index}
          onClick={() => choisirStation(arret)}
          offset={-300}
          smooth={true}
          to="laRame"
        >
          <Ruban $couleur={lignesC1.hex[0]}>
            <CercleStation
              icon={faCircle}
              $couleur={sortiesC5 === arret && "var(--c0)"}
            />
          </Ruban>
          <NomStation
            $poids={
              index === stationsOrdonnees.slice(1).length - 1
                ? "bold"
                : "normal"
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
            {lignesC1.metro1?.includes(arret) && (
              <img alt="métro 1" src={signaMetro.metro1} />
            )}
            {lignesC1.metro2?.includes(arret) && (
              <img alt="métro 2" src={signaMetro.metro2} />
            )}
            {lignesC1.metro4?.includes(arret) && (
              <img alt="métro 4" src={signaMetro.metro4} />
            )}
            {lignesC1.metro5?.includes(arret) && (
              <img alt="métro 5" src={signaMetro.metro5} />
            )}
            {lignesC1.remA1?.includes(arret) && (
              <img alt="métro 1" src={signaRem.remA1} />
            )}
            {lignesC1.remA3?.includes(arret) && (
              <img alt="métro 2" src={signaRem.remA3} />
            )}
            {lignesC1.remA4?.includes(arret) && (
              <img alt="métro 4" src={signaRem.remA4} />
            )}
            {lignesC1.train11?.includes(arret) && (
              <img alt="train exo 11" src={signaTrains.train11} />
            )}
            {lignesC1.train12?.includes(arret) && (
              <img alt="train exo 12" src={signaTrains.train12} />
            )}
            {lignesC1.train13?.includes(arret) && (
              <img alt="train exo 13" src={signaTrains.train13} />
            )}
            {lignesC1.train14?.includes(arret) && (
              <img alt="train exo 14" src={signaTrains.train14} />
            )}
            {lignesC1.train15?.includes(arret) && (
              <img alt="train exo 15" src={signaTrains.train15} />
            )}
            {lignesC1.autobusExo?.includes(arret) && (
              <img alt="terminus métropolitain" src={signaletique.autobusExo} />
            )}
            {lignesC1.autocar?.includes(arret) && (
              <img alt="autocar interurbain" src={signaletique.autocar} />
            )}
            {lignesC1.navetteFluviale?.includes(arret) && (
              <img alt="navette fluviale" src={signaletique.navetteFluviale} />
            )}
            {lignesC1.srb?.includes(arret) && (
              <img alt="srb" src={signaletique.srb} />
            )}
            {lignesC1.stationnement?.includes(arret) && (
              <img
                alt="stationnement incitatif"
                src={signaletique.stationnement}
              />
            )}
            {lignesC1.viaAmtrak?.includes(arret) && (
              <img alt="train interurbain" src={signaletique.viaAmtrak} />
            )}
          </Installations>
        </ScrollLink>
      ))}
    </Container>
  );
};

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 100%;
  > * {
    background-color: initial;
    cursor: pointer;
    display: flex;
    padding: 0;
    &:disabled {
      opacity: 0.6;
      cursor: default;
    }
    &:hover {
      background-color: var(--c1);
    }
    &:first-child span:first-child {
      border-radius: 50px 50px 0 0;
    }
    &:last-child span:first-child {
      border-radius: 0 0 50px 50px;
    }
    img {
      width: 25px;
      @media screen and (max-width: 440px) {
        width: 22px;
      }
    }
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
  @media screen and (max-width: 440px) {
    width: 20px;
  }
`;

const CercleStation = styled(FontAwesomeIcon)`
  color: ${({ $couleur }) => $couleur};
  width: 16px;
  @media screen and (max-width: 440px) {
    width: 12px;
  }
`;

// milieu

const NomStation = styled.span`
  align-self: center;
  color: var(--c2);
  font-weight: ${({ $poids }) => $poids};
  padding: 10px;
  /* transform: ; */
  svg {
    margin-left: 5px;
  }
  @media screen and (max-width: 420px) {
    font-size: small;
  };
`;

// droite

const Installations = styled.span`
  align-self: center;
  padding: 10px 0;
`;

const Instructions = styled.section`
  font-size: large;
  font-weight: bold;
`

export default ListeStations;
