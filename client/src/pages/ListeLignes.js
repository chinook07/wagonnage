import { Contexte } from "../Contexte";
import { useContext } from "react";
import * as pictosMetro from "../images/metro/indexImages";
import * as pictosRem from "../images/rem/indexImages";
import styled from "styled-components";
import toutesLignes from "../donnees/toutesLignes";

const ListeLignes = () => {
  const {
    setLignes,
    lignesC1,
    setDirChoisi,
    setStations,
    setSorties,
    setPortes,
    setPorteAsc,
    setDebarqueGauche,
    setEscRoulants
  } = useContext(Contexte);

  const choisirLigne = (ligne) => {
    setLignes(ligne);
    setDirChoisi(undefined);
    setStations(undefined);
    setSorties(undefined);
    setPortes(undefined);
    setPorteAsc(undefined);
    setDebarqueGauche(false);
    setEscRoulants(undefined);
  };

  return (
    <Container>
      {toutesLignes.map((ligne, index) => {
        const estRem = ligne.voitures === 4;
        return (
          <BoutonLigne
            aria-label={`Choisir la ligne ${ligne.ligne}`}
            key={index}
            onClick={() => choisirLigne(ligne)}
            $opaque={!lignesC1 || ligne.sigle === lignesC1.sigle ? 1 : 0.5}
          >
            <img
              alt=""
              src={
                estRem
                  ? pictosRem[`rem${ligne.sigle.slice(3)}`]
                  : pictosMetro[`metro${ligne.sigle}`]
              }
            />
          </BoutonLigne>
        );
      })}
    </Container>
  );
};

const Container = styled.section`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  @media screen and (max-width: 360px) {
    gap: 5px;
  }
`;

const BoutonLigne = styled.button`
  background: none;
  cursor: pointer;
  opacity: ${({ $opaque }) => $opaque};
  padding: 0;
  width: 50px;
  img {
    display: block;
    width: 100%;
  }
  &:hover {
    opacity: 0.8;
  }
  @media screen and (max-width: 440px) {
    height: 40px;
    width: 40px;
  }
`;

export default ListeLignes;
