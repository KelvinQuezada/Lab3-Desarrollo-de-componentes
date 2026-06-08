import PropTypes from "prop-types";
import styles from "./materia-item.module.css";

export const MateriaItem = ({ icon, nombre, descripcion }) => {
  return (
    <article className={styles.item}>
      <div className={styles.icon}>{icon}</div>
      <h3>{nombre}</h3>
      <p>{descripcion}</p>
    </article>
  );
};

MateriaItem.propTypes = {
  icon: PropTypes.node.isRequired,
  nombre: PropTypes.string.isRequired,
  descripcion: PropTypes.string.isRequired,
};
