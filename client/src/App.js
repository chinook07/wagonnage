import { Element } from "react-scroll";
import APropos from "./comp/APropos";
import Directions from "./pages/Directions";
import Entete from "./comp/Entete";
import EtatMetro from "./comp/EtatMetro";
import Liens from "./comp/Liens";
import ListeLignes from "./pages/ListeLignes";
import ListeStations from "./pages/ListeStations";
import Pied from "./comp/Pied";
import styled from "styled-components";

const App = () => {
  return (
    <>
      <Entete />
      <GrosContenant>
        <EtatMetro />
        <ListeLignes />
        <Directions />
        <ListeStations />
        <APropos />
        <Liens />
      </GrosContenant>
      <Pied />
      {/* VS codium */}
    </>
  );
};

const GrosContenant = styled.main`
  padding-bottom: 50px;
`;

export default App;
