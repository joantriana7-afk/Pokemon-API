import { updateFavoritesList } from "./render.js";
import { pokemonActual } from "./search.js";

export function saveFavorite() {
  if (!pokemonActual) {
    alert("Primero busca un Pokémon.");
    return;
  }

  let texto = localStorage.getItem("favoritos");
  let lista = texto ? JSON.parse(texto) : [];

  const yaExiste = lista.find((p) => p.nombre === pokemonActual.nombre);

  if (yaExiste) {
    alert("Ese Pokémon ya está guardado en favoritos.");
    return;
  }

  const favoritoNuevo = {
    nombre: pokemonActual.nombre,
    imagen: pokemonActual.imagen
  };

  lista.push(favoritoNuevo);
  localStorage.setItem("favoritos", JSON.stringify(lista));
  updateFavoritesList();
}