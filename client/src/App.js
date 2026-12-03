import { Element } from "react-scroll";
import APropos from "./comp/APropos";
import Directions from "./pages/Directions";
import Entete from "./comp/Entete";
import EtatMetro from "./comp/EtatMetro";
import Liens from "./comp/Liens";
import LigneChoisie from "./pages/LigneChoisie";
import ListeStations from "./pages/ListeStations";
import Pied from "./comp/Pied";
import Rame from "./pages/Rame";
import styled from "styled-components";

const App = () => {
  return (
    <>
      <Entete />
      <GrosContenant>
        <EtatMetro />
        <LigneChoisie />
        <Directions />
        <ListeStations />
        <Element name="laRame">
          <Rame />
        </Element>
        {/* <Rame /> */}
        <APropos />
        <Liens />
      </GrosContenant>
      <Pied />
    </>
  );
};

const GrosContenant = styled.main`
  padding-bottom: 50px;
`;

export default App;
