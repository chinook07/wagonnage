import { Contexte } from "../Contexte";
import {
  faCircle,
  faCircleArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useEffect } from "react";
import styled from "styled-components";
import toutesLignes from "../donnees/toutesLignes";

const Directions = () => {
  const {
    lignesC1,
    directionsC2,
    setDirections,
    dirChoisiC3,
    setDirChoisi,
    setSorties,
    setPortes,
    setPorteAsc,
    setDebarqueGauche,
    setEscRoulants
  } = useContext(Contexte);

  useEffect(() => {
    if (!lignesC1) return;
    setDirections(
      toutesLignes.find((ligne) => ligne.sigle === lignesC1.sigle)?.terminus,
    );
  }, [lignesC1, setDirections]);

  const choisirLaDir = (gir) => {
    setDirChoisi(gir);
    setSorties(undefined);
    setPortes(undefined);
    setPorteAsc(undefined);
    setDebarqueGauche(false);
    setEscRoulants(undefined);
  };

  if (!lignesC1 || !directionsC2?.[1]) {
    return (
      <Instructions>
        <FontAwesomeIcon icon={faCircleArrowRight} />
        <span> Vous voyagez sur quelle ligne?</span>
      </Instructions>
    );
  }

  return (
    <Container>
      {directionsC2.map((term, index) => (
        <BoutonDir
          key={index}
          onClick={() => choisirLaDir(index)}
          $opaque={dirChoisiC3 === undefined || index === dirChoisiC3 ? 1 : 0.5}
        >
          <CercleColore $couleur={lignesC1.hex} icon={faCircle} />
          <TexteDir>
            <span>Direction</span>
            <span>{term}</span>
          </TexteDir>
        </BoutonDir>
      ))}
    </Container>
  );
};

const Container = styled.section`
  background-color: var(--c2);
  display: flex;
  gap: 10px;
  justify-content: center;
  @media screen and (max-width: 400px) {
    gap: 4px;
  }
`;

const BoutonDir = styled.button`
  align-items: center;
  background-color: var(--c1);
  color: var(--c2);
  display: flex;
  gap: 5px;
  opacity: ${({ $opaque }) => $opaque};
  padding: 8px;
  width: 48%;
  max-width: 200px;
  &:hover {
    opacity: 0.8;
  }
  @media screen and (max-width: 400px) {
    padding: 10px 5px;
  }
`;

const CercleColore = styled(FontAwesomeIcon)`
  color: ${({ $couleur }) => $couleur};
  min-width: 10%;
`;

const TexteDir = styled.div`
  align-items: flex-start;
  display: flex;
  font-family: "univers57", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  flex-direction: column;
  text-align: left;
  span:last-child {
    font-size: medium;
  }
`;

const Instructions = styled.section`
  font-size: large;
  font-weight: bold;
`;

export default Directions;
