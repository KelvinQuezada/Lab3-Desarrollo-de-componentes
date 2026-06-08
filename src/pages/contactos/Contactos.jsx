import { useState } from "react";
import styles from "./contactos.module.css";

const Contactos = () => {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "" });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setEnviado(true);
    setForm({ nombre: "", correo: "", mensaje: "" });
  };

  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <h1>Contactos</h1>
        <p>Envía un mensaje y encontrarás ayuda para tu laboratorio.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Nombre
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
            />
          </label>
          <label>
            Correo electrónico
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={handleChange}
              placeholder="tu@correo.com"
              required
            />
          </label>
          <label>
            Mensaje
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              placeholder="Describe tu duda"
              rows="5"
              required
            />
          </label>

          <button type="submit">Enviar mensaje</button>
          {enviado && <p className={styles.success}>Mensaje enviado correctamente.</p>}
        </form>
      </div>

      <div className={styles.info}>
        <h2>Detalles de contacto</h2>
        <p>Estamos listos para ayudarte con el laboratorio y con los componentes reutilizables.</p>
        <ul>
          <li>Docente: Ing. Carla Mendoza</li>
          <li>Asignatura: Programación Integrativa de Componentes Web</li>
          <li>Campus: ESPE</li>
        </ul>
      </div>
    </section>
  );
};

export default Contactos;
