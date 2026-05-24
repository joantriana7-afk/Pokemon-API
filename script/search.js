export let pokemonActual = null;

function showStatus(message, type = "") {
  const estado = document.getElementById("estado");
  estado.textContent = message;
  estado.className = `estado visible ${type}`.trim();
}

function hideStatus() {
  const estado = document.getElementById("estado");
  estado.textContent = "";
  estado.className = "estado";
}

function capitalize(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export async function searchPokemon() {
  const input = document.getElementById("pokemonInput");
  const resultado = document.getElementById("resultado");

  const nombre = input.value.trim().toLowerCase();

  if (!nombre) {
    showStatus("Escribe el nombre de un Pokémon.", "error");
    return;
  }

  showStatus("Buscando Pokémon...", "loading");
  resultado.className = "resultado vacio";
  resultado.innerHTML = "<p>Cargando información...</p>";

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

    if (!response.ok) {
      throw new Error("Pokémon no encontrado");
    }

    const data = await response.json();

    pokemonActual = {
      id: data.id,
      nombre: data.name,
      imagen: data.sprites.other["official-artwork"].front_default || data.sprites.front_default,
      tipos: data.types.map((item) => item.type.name),
      habilidades: data.abilities.map((item) => item.ability.name),
      altura: data.height,
      peso: data.weight,
      experiencia: data.base_experience,
      stats: data.stats.map((item) => ({
        nombre: item.stat.name,
        valor: item.base_stat,
      })),
    };

    renderPokemon(pokemonActual);
    hideStatus();
  } catch (error) {
    pokemonActual = null;
    resultado.className = "resultado vacio";
    resultado.innerHTML = "<p>No se pudo cargar el Pokémon.</p>";
    showStatus("No encontramos ese Pokémon. Revisa el nombre e intenta otra vez.", "error");
  }
}

function renderPokemon(pokemon) {
  const resultado = document.getElementById("resultado");
  resultado.className = "resultado";

  const tiposHTML = pokemon.tipos
    .map((tipo) => `<span class="type-badge type-${tipo}">${capitalize(tipo)}</span>`)
    .join("");

  const habilidadesHTML = pokemon.habilidades
    .map((habilidad) => `<span class="ability-badge">${capitalize(habilidad.replace("-", " "))}</span>`)
    .join("");

  const statsHTML = pokemon.stats
    .map((stat) => {
      const porcentaje = Math.min(stat.valor, 150);
      return `
        <div class="stat">
          <div class="stat-top">
            <span>${capitalize(stat.nombre.replace("-", " "))}</span>
            <strong>${stat.valor}</strong>
          </div>
          <div class="stat-bar">
            <div class="stat-fill" style="width: ${porcentaje}%"></div>
          </div>
        </div>
      `;
    })
    .join("");

  resultado.innerHTML = `
    <article class="pokemon-card">
      <div class="pokemon-figure">
        <img src="${pokemon.imagen}" alt="${pokemon.nombre}">
      </div>

      <div class="pokemon-info">
        <div class="pokemon-header">
          <h2 class="pokemon-name">${capitalize(pokemon.nombre)}</h2>
          <span class="pokemon-id">#${pokemon.id}</span>
        </div>

        <div class="types">${tiposHTML}</div>

        <div class="data-grid">
          <div class="data-item">
            <span class="data-label">Altura</span>
            <span class="data-value">${pokemon.altura / 10} m</span>
          </div>
          <div class="data-item">
            <span class="data-label">Peso</span>
            <span class="data-value">${pokemon.peso / 10} kg</span>
          </div>
          <div class="data-item">
            <span class="data-label">Experiencia base</span>
            <span class="data-value">${pokemon.experiencia}</span>
          </div>
        </div>

        <div>
          <h3>Habilidades</h3>
          <div class="abilities">${habilidadesHTML}</div>
        </div>

        <div>
          <h3>Estadísticas</h3>
          <div class="stats">${statsHTML}</div>
        </div>
      </div>
    </article>
  `;
}