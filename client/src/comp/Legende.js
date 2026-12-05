import * as signaletique from "../images/indexImages";
import * as signaMetro from "../images/metro/indexImages";
import * as signaRem from "../images/rem/indexImages";
import * as signaTrains from "../images/trainExo/indexImages";
import styled from "styled-components";

const Legende = () => {
  console.log(signaMetro);

  return (
    <Container>
      <LigneLegende>
        <div>
          <img src={signaletique.fauteuil} />
        </div>
        <p>Accessible par ascenseur</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaMetro.metro1} />
          <img src={signaMetro.metro2} />
          <img src={signaMetro.metro4} />
          <img src={signaMetro.metro5} />
        </div>
        <p>Correspondance métro</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaRem.remA1} />
          <img src={signaRem.remA3} />
          <img src={signaRem.remA4} />
        </div>
        <p>Correspondance REM</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaTrains.train11} />
          <img src={signaTrains.train12} />
          <img src={signaTrains.train13} />
          <img src={signaTrains.train14} />
          <img src={signaTrains.train15} />
        </div>
        <p>Correspondance train de banlieue</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.srb} />
        </div>
        <p>SRB</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.autobusExo} />
        </div>
        <p>Terminus métropolitain</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.navetteFluviale} />
        </div>
        <p>Navette fluviale</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.stationnement} />
        </div>
        <p>Stationnement incitatif</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.autocar} />
        </div>
        <p>Autocar interurbain</p>
      </LigneLegende>
      <LigneLegende>
        <div>
          <img src={signaletique.viaAmtrak} />
        </div>
        <p>Train interurbain</p>
      </LigneLegende>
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
