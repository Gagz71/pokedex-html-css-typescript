// Interface pour un Pokemon
interface IPokemon {
  id: number;
  name: string;
  nameFr: string;
  image: string;
  type: string;
  typesArray: string[];
  descriptionFr: string;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    speed: number;
    specialAttack: number;
    specialDefense: number;
  };
  height: number;
  weight: number;
  weaknesses: string[];
  resistances: string[];
  abilities: string[];
}

const container: HTMLElement | any = document.getElementById("app");
const pokemons: number = 151; // Génération 1
const revealedCards: Set<number> = new Set(); // Cartes déjà révélées

// Fonction pour mélanger un tableau (algorithme Fisher-Yates)
const shuffleArray = (array: number[]): number[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Tableau des IDs mélangé
const pokemonIds = shuffleArray(Array.from({ length: pokemons }, (_, i) => i + 1));

// Couleurs par type
const typeColors: { [key: string]: { primary: string; secondary: string; gradient: string } } = {
  "Normal": { primary: "#A8A878", secondary: "#C6C6A7", gradient: "linear-gradient(135deg, #A8A878 0%, #C6C6A7 100%)" },
  "Feu": { primary: "#F08030", secondary: "#F5AC78", gradient: "linear-gradient(135deg, #F08030 0%, #FFCC99 100%)" },
  "Eau": { primary: "#6890F0", secondary: "#9DB7F5", gradient: "linear-gradient(135deg, #4A7FB8 0%, #85B3F0 100%)" },
  "Plante": { primary: "#78C850", secondary: "#A7DB8D", gradient: "linear-gradient(135deg, #5FA83B 0%, #8FD460 100%)" },
  "Électrik": { primary: "#F8D030", secondary: "#FAE078", gradient: "linear-gradient(135deg, #F0C108 0%, #F8E55B 100%)" },
  "Glace": { primary: "#98D8D8", secondary: "#BCE6E6", gradient: "linear-gradient(135deg, #7CC5C5 0%, #B8E8E8 100%)" },
  "Combat": { primary: "#C03028", secondary: "#D67873", gradient: "linear-gradient(135deg, #A02018 0%, #D85850 100%)" },
  "Poison": { primary: "#A040A0", secondary: "#C183C1", gradient: "linear-gradient(135deg, #803080 0%, #C060C0 100%)" },
  "Sol": { primary: "#E0C068", secondary: "#EBD69D", gradient: "linear-gradient(135deg, #D4A72C 0%, #F0E68C 100%)" },
  "Vol": { primary: "#A890F0", secondary: "#C6B7F5", gradient: "linear-gradient(135deg, #8A75D8 0%, #BDA8F0 100%)" },
  "Psy": { primary: "#F85888", secondary: "#FA92B2", gradient: "linear-gradient(135deg, #F03068 0%, #FF80A8 100%)" },
  "Insecte": { primary: "#A8B820", secondary: "#C6D16E", gradient: "linear-gradient(135deg, #8A9518 0%, #C0D050 100%)" },
  "Roche": { primary: "#B8A038", secondary: "#D1C17D", gradient: "linear-gradient(135deg, #A08020 0%, #C8B878 100%)" },
  "Spectre": { primary: "#705898", secondary: "#A292BC", gradient: "linear-gradient(135deg, #584080 0%, #9070B8 100%)" },
  "Dragon": { primary: "#7038F8", secondary: "#A27DFA", gradient: "linear-gradient(135deg, #5020E0 0%, #9060F8 100%)" },
  "Ténèbres": { primary: "#705848", secondary: "#A29288", gradient: "linear-gradient(135deg, #584038 0%, #907868 100%)" },
  "Acier": { primary: "#B8B8D0", secondary: "#D1D1E0", gradient: "linear-gradient(135deg, #A0A0C0 0%, #C8C8D8 100%)" },
  "Fée": { primary: "#EE99AC", secondary: "#F4BDC9", gradient: "linear-gradient(135deg, #E872A0 0%, #FFB8CC 100%)" }
};

// Fonction principale pour charger tous les Pokémon
const fetchData = (): void => {
  pokemonIds.forEach(id => {
    getPokemon(id);
  });
};

// Récupération des données d'un Pokémon
const getPokemon = async (id: number): Promise<void> => {
  try {
    // Récupère les données basiques
    const data: Response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const pokemon: any = await data.json();

    // Récupère les données de l'espèce (pour le français)
    const speciesData: Response = await fetch(pokemon.species.url);
    const species: any = await speciesData.json();

    // Nom en français
    const nameFr = species.names.find((n: any) => n.language.name === "fr")?.name || pokemon.name;

    // Description en français
    const flavorTextFr = species.flavor_text_entries
      .find((entry: any) => entry.language.name === "fr")
      ?.flavor_text.replace(/\n|\f/g, " ") || "Aucune description disponible";

    // Types en français
    const typesFr = await Promise.all(
      pokemon.types.map(async (t: any) => {
        const typeData = await fetch(t.type.url);
        const typeJson: any = await typeData.json();
        return typeJson.names.find((n: any) => n.language.name === "fr")?.name || t.type.name;
      })
    );

    // Faiblesses et résistances
    const typeDetailsPromises = pokemon.types.map((t: any) => fetch(t.type.url).then(r => r.json()));
    const typeDetails = await Promise.all(typeDetailsPromises);
    
    const weaknesses: string[] = [];
    const resistances: string[] = [];
    
    typeDetails.forEach((typeDetail: any) => {
      typeDetail.damage_relations.double_damage_from.forEach((w: any) => {
        const weakName = typeColors[w.name.charAt(0).toUpperCase() + w.name.slice(1)] ? 
          w.name.charAt(0).toUpperCase() + w.name.slice(1) : w.name;
        if (!weaknesses.includes(weakName)) weaknesses.push(weakName);
      });
      
      typeDetail.damage_relations.half_damage_from.forEach((r: any) => {
        const resName = r.name.charAt(0).toUpperCase() + r.name.slice(1);
        if (!resistances.includes(resName)) resistances.push(resName);
      });
    });

    // Capacités
    const abilities = pokemon.abilities
      .slice(0, 2)
      .map((a: any) => a.ability.name)
      .map((name: string) => name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' '));

    const transformedPokemon: IPokemon = {
      id: pokemon.id,
      name: pokemon.name,
      nameFr: nameFr,
      image: pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default,
      type: typesFr.join(" / "),
      typesArray: typesFr,
      descriptionFr: flavorTextFr,
      stats: {
        hp: pokemon.stats[0].base_stat,
        attack: pokemon.stats[1].base_stat,
        defense: pokemon.stats[2].base_stat,
        speed: pokemon.stats[5].base_stat,
        specialAttack: pokemon.stats[3].base_stat,
        specialDefense: pokemon.stats[4].base_stat,
      },
      height: pokemon.height / 10,
      weight: pokemon.weight / 10,
      weaknesses: weaknesses.slice(0, 3),
      resistances: resistances.slice(0, 2),
      abilities: abilities
    };

    showPokemon(transformedPokemon);
  } catch (error) {
    console.error(`Erreur pour le Pokémon #${id}:`, error);
  }
};

// Affichage d'une carte Pokémon style TCG
const showPokemon = (pokemon: IPokemon): void => {
  const typeColor = typeColors[pokemon.typesArray[0]] || typeColors["Normal"];
  
  const output: string = `
    <div class="card-container" id="card-${pokemon.id}">
      <div class="card-flipper">
        <!-- FACE ARRIÈRE (dos de carte) -->
        <div class="card-back" onclick="flipCard(${pokemon.id})"></div>
        
        <!-- FACE AVANT (carte style TCG) -->
        <div class="card-front card-tcg" onclick="showModal(${pokemon.id})">
          <div class="card-border">
            <div class="card-content" style="background: ${typeColor.gradient}">
              
              <!-- En-tête -->
              <div class="card-header-tcg">
                <span class="card-name-tcg">${pokemon.nameFr}</span>
                <span class="card-hp-tcg">PV ${pokemon.stats.hp} <span class="hp-icon">❤️</span></span>
              </div>

              <!-- Image du Pokémon -->
              <div class="card-image-box">
                <div class="holographic-effect"></div>
                <img src="${pokemon.image}" alt="${pokemon.nameFr}" class="card-pokemon-img" />
              </div>

              <!-- Type et numéro -->
              <div class="card-type-section">
                <div class="type-badges-tcg">
                  ${pokemon.typesArray.map(t => `
                    <span class="type-badge-tcg" style="background: ${typeColors[t]?.primary || '#A8A878'}">
                      ${t}
                    </span>
                  `).join('')}
                </div>
                <span class="card-number-tcg">#${String(pokemon.id).padStart(3, '0')}</span>
              </div>

              <!-- Section Capacités (fake attacks) -->
              <div class="card-attacks">
                ${pokemon.abilities.slice(0, 2).map((ability, idx) => `
                  <div class="attack-item">
                    <div class="attack-name">${ability}</div>
                    <div class="attack-damage">${idx === 0 ? pokemon.stats.attack : pokemon.stats.specialAttack}</div>
                  </div>
                `).join('')}
              </div>

              <!-- Faiblesses et Résistances -->
              <div class="card-bottom-info">
                ${pokemon.weaknesses.length > 0 ? `
                  <div class="weakness-section">
                    <span class="label-small">Faiblesse</span>
                    <div class="weakness-icons">
                      ${pokemon.weaknesses.slice(0, 2).map(w => `
                        <span class="weakness-icon">${w.slice(0, 3)}</span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
                ${pokemon.resistances.length > 0 ? `
                  <div class="resistance-section">
                    <span class="label-small">Résistance</span>
                    <div class="resistance-icons">
                      ${pokemon.resistances.slice(0, 1).map(r => `
                        <span class="resistance-icon">${r.slice(0, 3)}</span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  container.innerHTML += output;

  // Stocke les données pour la modal
  (window as any)[`pokemon_${pokemon.id}`] = pokemon;
};

// Fonction pour retourner la carte
(window as any).flipCard = (id: number) => {
  const cardContainer = document.getElementById(`card-${id}`);
  const flipper = cardContainer?.querySelector('.card-flipper');
  
  if (flipper && !revealedCards.has(id)) {
    flipper.classList.add('flipped');
    revealedCards.add(id);
    
    setTimeout(() => {
      (window as any).showModal(id);
    }, 600);
  } else if (revealedCards.has(id)) {
    (window as any).showModal(id);
  }
};

// Modal avec stats détaillées
(window as any).showModal = (id: number) => {
  const pokemon: IPokemon = (window as any)[`pokemon_${id}`];
  if (!pokemon) return;

  const typeColor = typeColors[pokemon.typesArray[0]] || typeColors["Normal"];

  const modalHTML = `
    <div class="modal-overlay" onclick="closeModal()">
      <div class="modal-content modal-typed" onclick="event.stopPropagation()" 
           style="background: linear-gradient(180deg, ${typeColor.secondary} 0%, #ffffff 30%); border-top: 8px solid ${typeColor.primary}">
        <button class="modal-close" onclick="closeModal()">×</button>
        
        <div class="modal-header">
          <span class="modal-id">#${String(pokemon.id).padStart(3, '0')}</span>
          <h2 class="modal-name">${pokemon.nameFr}</h2>
          <div class="modal-types">
            ${pokemon.typesArray.map(t => `<span class="type-badge" style="background: ${typeColors[t]?.primary || '#A8A878'}">${t}</span>`).join("")}
          </div>
        </div>

        <img class="modal-image" src="${pokemon.image}" alt="${pokemon.nameFr}" />
        
        <div class="modal-info">
          <div class="info-row">
            <span class="info-label">Taille</span>
            <span class="info-value">${pokemon.height} m</span>
          </div>
          <div class="info-row">
            <span class="info-label">Poids</span>
            <span class="info-value">${pokemon.weight} kg</span>
          </div>
        </div>

        <p class="modal-description">${pokemon.descriptionFr}</p>

        <div class="stats-container">
          <h3>Statistiques</h3>
          ${Object.entries({
            "PV": pokemon.stats.hp,
            "Attaque": pokemon.stats.attack,
            "Défense": pokemon.stats.defense,
            "Att. Spé": pokemon.stats.specialAttack,
            "Déf. Spé": pokemon.stats.specialDefense,
            "Vitesse": pokemon.stats.speed
          }).map(([name, value]) => `
            <div class="stat">
              <span class="stat-name">${name}</span>
              <div class="stat-bar">
                <div class="stat-fill" style="width: ${(value / 255) * 100}%; background: ${typeColor.primary}"></div>
              </div>
              <span class="stat-value">${value}</span>
            </div>
          `).join('')}
        </div>

        ${pokemon.abilities.length > 0 ? `
          <div class="abilities-section">
            <h3>Capacités</h3>
            <div class="abilities-list">
              ${pokemon.abilities.map(a => `<span class="ability-badge" style="background: ${typeColor.primary}">${a}</span>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
};

// Fermer la modal
(window as any).closeModal = () => {
  const modal = document.querySelector(".modal-overlay");
  if (modal) {
    modal.remove();
  }
};

// Lancer le chargement
fetchData();