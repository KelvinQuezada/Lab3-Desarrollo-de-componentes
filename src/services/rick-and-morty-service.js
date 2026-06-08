const BASE_URL = "https://rickandmortyapi.com/api";

export async function getPersonajes(pagina = 1) {
  const res = await fetch(`${BASE_URL}/character?page=${pagina}`);
  if (!res.ok) {
    throw new Error("Error al obtener personajes");
  }
  return res.json();
}

export const obtenerPersonajes = getPersonajes;

export async function getPersonaje(id) {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) {
    throw new Error("Error al obtener personaje");
  }
  return res.json();
}

export async function getEpisodios(pagina = 1) {
  const res = await fetch(`${BASE_URL}/episode?page=${pagina}`);
  if (!res.ok) {
    throw new Error("Error al obtener episodios");
  }
  return res.json();
}

export async function getEpisodio(id) {
  const res = await fetch(`${BASE_URL}/episode/${id}`);
  if (!res.ok) {
    throw new Error("Error al obtener episodio");
  }
  return res.json();
}

export async function getUbicaciones(pagina = 1) {
  const res = await fetch(`${BASE_URL}/location?page=${pagina}`);
  if (!res.ok) {
    throw new Error("Error al obtener ubicaciones");
  }
  return res.json();
}

export async function getUbicacion(id) {
  const res = await fetch(`${BASE_URL}/location/${id}`);
  if (!res.ok) {
    throw new Error("Error al obtener ubicación");
  }
  return res.json();
}
