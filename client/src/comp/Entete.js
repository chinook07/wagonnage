import { Contexte } from "../Contexte";
import { useContext } from "react";
import styled from "styled-components";

const Entete = () => {
  
  const {
    setLignes,
    setDirChoisi,
    setStations,
    setSorties,
    setPortes,
    setPorteAsc,
    setDebarqueGauche,
  } = useContext(Contexte);

  const reset = () => {
    setLignes(undefined);
    setDirChoisi(undefined);
    setStations(undefined);
    setSorties(undefined);
    setPortes(undefined);
    setPorteAsc(undefined);
    setDebarqueGauche(false);
  }

  return (
    <Container>
      {/* <FontAwesomeIcon icon={faCircle} /> */}
      <h1>
        <button onClick={() => reset()}>Wagonnage</button>
      </h1>
    </Container>
  );
};

const Container = styled.header`
  padding: 15px 0;
  h1 {
    text-align: center;
    margin: 0;
    button {
      background: none;
      color: var(--c2);
      font-family: "univers57", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      font-size: xx-large;
      font-weight: bold;
    }
  }
`;

export default Entete;
