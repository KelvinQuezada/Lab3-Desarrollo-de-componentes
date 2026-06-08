import { RiLightbulbFlashFill, RiStackFill, RiGitBranchFill, RiGitMergeFill } from "react-icons/ri";
import { ConceptoCard } from "../../components/concepto-card";
import styles from "./inicio.module.css";

const conceptos = [
  {
    titulo: "Componentes reutilizables",
    descripcion: "Crea elementos genéricos que puedas usar en diferentes páginas sin escribir el mismo código varias veces.",
    icono: <RiStackFill />,
  },
  {
    titulo: "Props y datos",
    descripcion: "Envía información a tus componentes para que se adapten a distintos contenidos y escenarios.",
    icono: <RiGitBranchFill />,
  },
  {
    titulo: "Estado y efectos",
    descripcion: "Aprende a manejar datos dinámicos y a consumir APIs en tiempo real con React.",
    icono: <RiGitMergeFill />,
  },
  {
    titulo: "Navegación y rutas",
    descripcion: "Organiza tu laboratorio con rutas para que cada página muestre lo que el usuario necesita.",
    icono: <RiLightbulbFlashFill />,
  },
];

const Inicio = () => {
  return (
    <section className={styles.container}>
      <div className={styles.hero}>
        <div>
          <span className={styles.pill}>Laboratorio React</span>
          <h1>Desarrollo de componentes reutilizables con React</h1>
          <p>Bienvenido al laboratorio. Aprende a construir páginas con rutas, cards, formularios y consumo de APIs.</p>
        </div>
      </div>

      <div className={styles.section}>
        <h2>Conceptos clave</h2>
        <p>Estos son los fundamentos que trabajaremos en este laboratorio.</p>
        <div className={styles.cards}>
          {conceptos.map((concepto) => (
            <ConceptoCard
              key={concepto.titulo}
              icon={concepto.icono}
              titulo={concepto.titulo}
              descripcion={concepto.descripcion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Inicio;
