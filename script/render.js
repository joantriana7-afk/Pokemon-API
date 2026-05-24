function capitalize(texto) {
  if (!texto) return "Sin nombre";
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function updateFavoritesList() {
  let favoritos = localStorage.getItem("favoritos");
  favoritos = favoritos ? JSON.parse(favoritos) : [];

  const contenedor = document.getElementById("favoritos");
  if (!contenedor) return;

  if (!Array.isArray(favoritos) || favoritos.length === 0) {
    contenedor.innerHTML = `
      <div class="favorite-empty">
        <p>No tienes Pokémon favoritos guardados.</p>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = "";

  favoritos.forEach((pokemon, index) => {
    const nombre = pokemon.nombre || pokemon.name || "pokemon";
    const imagen = pokemon.imagen || pokemon.image || "";

    const card = document.createElement("article");
    card.className = "favorite-card";

    card.innerHTML = `
      ${imagen
        ? `<img src="${imagen}" alt="${nombre}">`
        : `<p style="margin-bottom:10px; color:#cbd5e1;">Sin imagen</p>`
      }
      <h3>${capitalize(nombre)}</h3>
      <button class="btn btn-danger btn-small" data-index="${index}">
        Eliminar
      </button>
    `;

    contenedor.appendChild(card);
  });

  addDeleteEvents();
}

function addDeleteEvents() {
  const botonesEliminar = document.querySelectorAll("[data-index]");

  botonesEliminar.forEach((boton) => {
    boton.addEventListener("click", function () {
      const index = Number(this.getAttribute("data-index"));

      let favoritos = localStorage.getItem("favoritos");
      favoritos = favoritos ? JSON.parse(favoritos) : [];

      favoritos.splice(index, 1);
      localStorage.setItem("favoritos", JSON.stringify(favoritos));

      updateFavoritesList();
    });
  });
}

function toggleFavorites() {
  const section = document.getElementById("favoritesSection");
  const button = document.getElementById("toggleFavoritesBtn");

  section.classList.toggle("oculto");

  if (section.classList.contains("oculto")) {
    button.textContent = "Ver favoritos";
  } else {
    button.textContent = "Ocultar favoritos";
    updateFavoritesList();
  }
}

function deleteFavorites() {
  const confirmar = confirm("¿Seguro que quieres eliminar todos los favoritos?");
  if (!confirmar) return;

  localStorage.removeItem("favoritos");
  updateFavoritesList();

  const section = document.getElementById("favoritesSection");
  section.classList.remove("oculto");
}

export { updateFavoritesList, toggleFavorites, deleteFavorites };