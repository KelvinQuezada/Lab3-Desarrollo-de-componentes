import PropTypes from "prop-types";
import styles from "./concepto-card.module.css";

export const ConceptoCard = ({ icon, titulo, descripcion }) => {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </article>
  );
};

ConceptoCard.propTypes = {
  icon: PropTypes.node.isRequired,
  titulo: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
};
