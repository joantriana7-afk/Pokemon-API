import { updateFavoritesList, toggleFavorites, deleteFavorites } from "./render.js";
import { searchPokemon } from "./search.js";
import { saveFavorite } from "./favorites.js";

const searchBtn = document.getElementById("searchBtn");
const favoriteBtn = document.getElementById("favoriteBtn");
const toggleFavoritesBtn = document.getElementById("toggleFavoritesBtn");
const deleteFavoritesBtn = document.getElementById("deleteFavoritesBtn");
const input = document.getElementById("pokemonInput");

searchBtn.addEventListener("click", searchPokemon);
favoriteBtn.addEventListener("click", saveFavorite);
toggleFavoritesBtn.addEventListener("click", toggleFavorites);
deleteFavoritesBtn.addEventListener("click", deleteFavorites);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchPokemon();
  }
});

updateFavoritesList();