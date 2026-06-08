import { RiBookOpenFill, RiComputerLine, RiToolsFill } from "react-icons/ri";
import { MateriaItem } from "../../components/materia-item";
import styles from "./nosotros.module.css";

const materias = [
  {
    nombre: "Programación Integrativa de Componentes Web",
    descripcion: "Aprende a desarrollar componentes modulares y reutilizables para aplicaciones reales.",
    icono: <RiBookOpenFill />,
  },
  {
    nombre: "Desarrollo de Interfaces React",
    descripcion: "Construye interfaces modernas con React, hooks y rutas para una experiencia SPA.",
    icono: <RiComputerLine />,
  },
  {
    nombre: "Diseño de Componentes",
    descripcion: "Aplica estilos encapsulados con CSS Modules y estructuras limpias en cada componente.",
    icono: <RiToolsFill />,
  },
];

const Nosotros = () => {
  return (
    <section className={styles.container}>
      <div className={styles.hero}>
        <div>
          <span className={styles.pill}>Nosotros</span>
          <h1>Materias y herramientas del laboratorio</h1>
          <p>Conoce las asignaturas del semestre usando componentes reutilizables y iconos de React Icons.</p>
        </div>
      </div>

      <div className={styles.cards}>
        {materias.map((materia) => (
          <MateriaItem
            key={materia.nombre}
            icon={materia.icono}
            nombre={materia.nombre}
            descripcion={materia.descripcion}
          />
        ))}
      </div>
    </section>
  );
};

export default Nosotros;
