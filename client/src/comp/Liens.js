import { ExternalLink } from "react-external-link";
import {
  faBicycle,
  faMap,
  faStopwatch,
  faWheelchair,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

const Liens = () => {
  return (
    <Container>
      <h2>Liens</h2>
      <ul>
        <li>
          <ExternalLink href="https://www.stm.info/guide-reseau/plans-reseaux">
            <FontAwesomeIcon icon={faMap} />
            <span>Plans des quartiers autour des stations de métro</span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://rem.info/fr/se-deplacer/stations-du-reseau">
            <FontAwesomeIcon icon={faMap} />
            <span>Fiches des stations REM</span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink
            href="http://stations.albertguillaumes.cat/"
            hreflang="en"
          >
            <FontAwesomeIcon icon={faMap} />
            <span>Schémas 3D des stations de métro (ANG)</span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://busendirect.com/">
            <FontAwesomeIcon icon={faStopwatch} />
            <span>Suivi en temps réel des autobus et des trains</span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://map.montrax.org/">
            <FontAwesomeIcon icon={faStopwatch} />
            <span>
              Suivi en temps réel des trains et composition de leurs rames
            </span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://allemannsdata.com/examples/montreal_in_motion/">
            <FontAwesomeIcon icon={faStopwatch} />
            <span>Animation des déplacements de la région métropolitaine</span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://onroule.org/ressources/metro-rem/">
            <FontAwesomeIcon icon={faWheelchair} />
            <span>Schémas d'accessibilité des stations de métro</span>
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://umap.openstreetmap.fr/fr/map/transport-intermodal-train-et-autobus-velo_570264">
            <FontAwesomeIcon icon={faBicycle} />
            <span>Transport intermodal avec le vélo</span>
          </ExternalLink>
        </li>
      </ul>
    </Container>
  );
};

const Container = styled.section`
  ul {
    list-style: none;
    padding-left: 0;
    li {
      margin-bottom: 5px;
      a {
        color: var(--c2);
      }
      svg {
        margin-right: 5px;
        @media screen and (max-width: 480px) {
          display: none;
        }
      }
    }
  }
`;

export default Liens;
