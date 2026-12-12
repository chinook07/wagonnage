import * as signaletique from "../images/indexImages";
import * as signaMetro from "../images/metro/indexImages";
import * as signaRem from "../images/rem/indexImages";
import * as signaTrains from "../images/trainExo/indexImages";
import installationsStations from "../donnees/installationsStations.json";
import styled from "styled-components";

const Legende = () => {
  console.log(signaMetro);

  const imagesPicto = {
    metro: signaMetro,
    rem: signaRem,
    trainExo: signaTrains,
    signaletique,
  };

  const groupes = [
    { dossier: "metro", titre: "Correspondance métro" },
    { dossier: "rem", titre: "Correspondance REM" },
    { dossier: "trainExo", titre: "Correspondance train de banlieue" },
  ];

  const titres = {
    srb: "SRB",
    autobusExo: "Terminus métropolitain",
    navetteFluviale: "Navette fluviale",
    stationnement: "Stationnement incitatif",
    autocar: "Autocar interurbain",
    viaAmtrak: "Train interurbain",
  };

  return (
    <Container aria-hidden="true">
      <LigneLegende>
        <div>
          <img src={signaletique.minutes} />
        </div>
        <p>Temps de déplacement à partir de la station</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.fauteuil} />
        </div>
        <p>Accessible par ascenseur</p>
      </LigneLegende>
      {groupes.map(({ dossier, titre }) => (
        <LigneLegende key={dossier}>
          <div>
            {installationsStations
              .filter((item) => item.dossier === dossier)
              .map(({ propriete, image }) => (
                <img key={propriete} src={imagesPicto[dossier][image]} alt="" />
              ))}
          </div>
          <p>{titre}</p>
        </LigneLegende>
      ))}
      {installationsStations
        .filter((item) => item.dossier === "signaletique")
        .map(({ propriete, image, dossier }) => (
          <LigneLegende key={propriete}>
            <div>
              <img src={imagesPicto[dossier][image]} alt="" />
            </div>
            <p>{titres[propriete]}</p>
          </LigneLegende>
        ))}
    </Container>
  );
};

const Container = styled.div`
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
`;

const LigneLegende = styled.div`
  align-items: center;
  display: flex;
  height: min-content;
  div {
    display: flex;
  }
  img {
    width: 25px;
  }
  p {
    font-size: small;
    margin: 0 5px;
  }
  &:nth-child(odd) {
    background-color: var(--c1);
  }
`;

export default Legende;
