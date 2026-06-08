import PropTypes from "prop-types";
import styles from "./personaje-card.module.css";

export const PersonajeCard = ({ personaje }) => {
  return (
    <article className={styles.card}>
      <img src={personaje.image} alt={personaje.name} />
      <div className={styles.content}>
        <h3>{personaje.name}</h3>
        <p>
          <span>Estado:</span> {personaje.status}
        </p>
        <p>
          <span>Especie:</span> {personaje.species}
        </p>
        <p>
          <span>Género:</span> {personaje.gender}
        </p>
        <p>
          <span>Origen:</span> {personaje.origin.name}
        </p>
        <p>
          <span>Ubicación:</span> {personaje.location.name}
        </p>
      </div>
    </article>
  );
};

PersonajeCard.propTypes = {
  personaje: PropTypes.shape({
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    status: PropTypes.string,
    species: PropTypes.string,
    gender: PropTypes.string,
    origin: PropTypes.shape({
      name: PropTypes.string,
    }).isRequired,
    location: PropTypes.shape({
      name: PropTypes.string,
    }).isRequired,
  }).isRequired,
};
