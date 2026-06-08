import { useEffect, useState } from "react";
import { obtenerPersonajes } from "../../services/rick-and-morty-service";
import { PersonajeCard } from "../../components/personaje-card";
import styles from "./personajes.module.css";

const Personajes = () => {
  const [personajes, setPersonajes] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [info, setInfo] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    obtenerPersonajes(pagina)
      .then((data) => {
        setPersonajes(data.results || []);
        setInfo(data.info || {});
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [pagina]);

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <span className={styles.pill}>Personajes</span>
          <h1>Explora personajes de Rick y Morty</h1>
          <p>Consulta el API oficial de Rick and Morty y navega entre páginas de personajes.</p>
        </div>
        <div className={styles.controls}>
          <button onClick={() => setPagina((page) => Math.max(page - 1, 1))} disabled={!info.prev || loading}>
            Anterior
          </button>
          <span>Página {pagina}</span>
          <button onClick={() => info.next && setPagina((page) => page + 1)} disabled={!info.next || loading}>
            Siguiente
          </button>
        </div>
      </header>

      {loading && <p className={styles.message}>Cargando personajes...</p>}
      {error && <p className={styles.error}>Error: {error}</p>}

      <div className={styles.grid}>
        {personajes.map((personaje) => (
          <PersonajeCard key={personaje.id} personaje={personaje} />
        ))}
      </div>
    </section>
  );
};

export default Personajes;
