import { Contexte } from "../Contexte";
import { ExternalLink } from "react-external-link";
import {
  faBan,
  faCircleCheck,
  faHourglassHalf,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect, useContext } from "react";
import styled from "styled-components";

const EtatMetro = () => {
  const { etatDuMetro, setEtatDuMetro } = useContext(Contexte);
  const [toutBien, setToutBien] = useState(true);
  const [messageAttente, setMessageAttente] = useState(0);

  useEffect(() => {
    obtenirEtatMetro();
    // obtenirEtatREM();
  }, []);

  const obtenirEtatMetro = async () => {
    const controller = new AbortController();
    const timer1 = setTimeout(() => {
      setMessageAttente(1);
    }, 3000);
    const timer2 = setTimeout(() => {
      setMessageAttente(2);
      controller.abort();
    }, 7000);
    try {
      const response = await fetch("https://api.touristechezsoi.ca/api/metro", {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Erreur API : ${response.status}`);
      }
      const data = await response.json();
      setEtatDuMetro(data.lignes);
      setToutBien(data.toutBien);
    } catch (error) {
      setMessageAttente(2);
      console.error("Erreur métro :", error);
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
    }
  };

  // const obtenirEtatREM = async () => {
  //   try {
  //     const response = await fetch("https://api.touristechezsoi.ca/api/rem");
  //     if (!response.ok) {
  //       throw new Error(`Erreur API : ${response.status}`);
  //     }
  //     const data = await response.json();
  //   } catch (error) {
  //     console.error("Erreur métro :", error);
  //   }
  // };

  return (
    <Container>
      {etatDuMetro !== undefined ? (
        <>
          {toutBien ? (
            <p>
              <FontAwesomeIcon icon={faCircleCheck} />
              <span> Le métro fonctionne normalement.</span>
            </p>
          ) : (
            etatDuMetro.map((ligne, index) => {
              return (
                <p key={index}>
                  Ligne {ligne.ligne} : {ligne.etat}
                </p>
              );
            })
          )}
        </>
      ) : (
        (() => {
          switch (messageAttente) {
            case 0:
              return (
                <p>
                  <FontAwesomeIcon icon={faSpinner} />
                  <span> En attente du serveur...</span>
                </p>
              );
            case 1:
              return (
                <p>
                  <FontAwesomeIcon icon={faHourglassHalf} />
                  <span> Hmm, ça prend plus long que prévu.</span>
                </p>
              );
            case 2:
              return (
                <p>
                  <FontAwesomeIcon icon={faBan} />
                  <span>
                     Désolé, le serveur de la STM ne répond pas. Voir{" "}
                    <ExternalLink href="https://www.stm.info/etat-du-service">
                      l'état du service ici
                    </ExternalLink>
                    .
                  </span>
                </p>
              );
            default:
              return null;
          }
        })()
      )}
      <p>
        <ExternalLink href="https://www.stm.info/horaires-et-trajets/metro?showAccessibility=true">
          Voir l'état des ascenseurs et des escaliers mécaniques
        </ExternalLink>
      </p>
      <p>
        <ExternalLink href="https://rem.info/fr/se-deplacer/etat-du-service">
          État du service du REM
        </ExternalLink>
      </p>
    </Container>
  );
};

const Container = styled.section`
  background-color: var(--u1a);
  a,
  p {
    color: var(--c0);
  }
`;

export default EtatMetro;
