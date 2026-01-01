# 🎴 Pokédex Interactif - Style TCG

Un Pokédex interactif moderne avec design inspiré des cartes Pokémon TCG officielles, effet flip 3D et informations complètes en français sur les 151 Pokémon de la première génération.

## ✨ Fonctionnalités

- **🎴 Design TCG Authentique** : Cartes inspirées des vraies cartes Pokémon avec bordure dorée, fonds colorés selon le type, et effet holographique
- **🔄 Effet Flip 3D** : Animation de retournement fluide au clic sur une carte
- **🇫🇷 Données en français** : Noms, descriptions et types traduits via l'API PokeAPI
- **📊 Statistiques complètes** : 6 stats détaillées (PV, Attaque, Défense, Att. Spé, Déf. Spé, Vitesse)
- **⚡ Faiblesses & Résistances** : Affichage des types faibles et résistants
- **🎯 Modal interactive** : Informations détaillées avec description, taille, poids et capacités
- **🎲 Ordre aléatoire** : Les Pokémon s'affichent dans un ordre différent à chaque chargement
- **📱 Responsive** : Compatible mobile, tablette et desktop

## 🎮 Démo

### Progression de la collection

![Début - Toutes les cartes retournées](./screenshots/grid-full.png)
*Au départ, toutes les cartes sont retournées - 151 Pokémon à découvrir !*

![En cours - Collection progressive](./screenshots/preview.png)
*Découverte progressive - Certaines cartes sont révélées, d'autres restent à découvrir*

![Collection complète](./screenshots/collection-revealed.png)
*Collection complète - Tous les Pokémon ont été découverts !*

### Détails des cartes

![Carte retournée](./screenshots/card-back.png)
*Dos de carte - Design Poké Ball officiel*

![Carte révélée](./screenshots/card-front.png)
*Carte révélée - Design TCG avec bordure dorée, types, attaques et faiblesses*

![Modal ouverte](./screenshots/modal.png)
*Modal interactive - Statistiques complètes, description et capacités*

## 🛠️ Technologies utilisées

- **TypeScript** : Typage statique pour un code robuste
- **HTML5/CSS3** : Structure et design moderne
- **PokeAPI** : Récupération des données Pokémon
- **CSS Grid** : Layout responsive et flexible
- **CSS Animations** : Effet flip 3D et transitions fluides

## 📦 Installation

### Prérequis

- Node.js (v14 ou supérieur)
- npm ou yarn

### Étapes

1. **Cloner le dépôt**
```bash
git clone https://github.com/Gagz71/pokedex-html-css-typescript.git
cd pokedex-html-css-typescript
```

2. **Compiler le TypeScript**
```bash
npx tsc
```

3. **Lancer le projet**

Avec **Live Server** (VS Code) :
- Clic droit sur `index.html`
- Sélectionner "Open with Live Server"

Ou avec un serveur HTTP local :
```bash
npx http-server
```

## 🎯 Utilisation

1. **Découvrir les cartes** : Cliquez sur une carte retournée pour révéler le Pokémon
2. **Voir les détails** : La modal s'ouvre automatiquement après le flip
3. **Consulter les stats** : Consultez les statistiques, faiblesses et capacités dans la modal
4. **Fermer la modal** : Cliquez en dehors ou sur le bouton ❌

## 📂 Structure du projet

```
pokedex-html-css-typescript/
├── public/
│   ├── js/
│   │   └── app.js          # TypeScript compilé
│   ├── style.css           # Styles CSS
│   └── dos-pokemon.jpg     # Image du dos de carte
├── src/
│   └── app.ts              # Code TypeScript source
├── index.html              # Page principale
├── tsconfig.json           # Configuration TypeScript
└── README.md
```

## 🎨 Design

### Palette de couleurs par type

Chaque type Pokémon a sa couleur officielle :
- 🔥 **Feu** : Orange (#F08030)
- 💧 **Eau** : Bleu (#6890F0)
- 🌿 **Plante** : Vert (#78C850)
- ⚡ **Électrik** : Jaune (#F8D030)
- ... et 14 autres types

### Caractéristiques visuelles

- **Bordure dorée** : Dégradé or brillant avec effet 3D
- **Fond texturé** : Damier beige/jaune style TCG pour la zone image
- **Effet holographique** : Animation rotative brillante
- **Typographie** : Montserrat Bold et Poppins

## 🔌 API

Ce projet utilise [PokeAPI](https://pokeapi.co/) pour récupérer :
- Informations basiques (nom, image, types, stats)
- Données d'espèce (nom français, description)
- Relations de types (faiblesses, résistances)
- Capacités du Pokémon

**Aucune clé API requise** - PokeAPI est gratuite et ouverte.

## 🚀 Fonctionnalités techniques

- **Interface TypeScript** : Typage fort des données Pokémon
- **Async/Await** : Gestion asynchrone des requêtes API
- **Algorithme Fisher-Yates** : Mélange aléatoire des cartes
- **CSS Transform 3D** : Animation flip perspective
- **Lazy Loading** : Chargement progressif des images

## 📸 Captures supplémentaires

Pour plus de détails visuels, consultez le dossier `screenshots/` qui contient également :
- Gros plan sur une carte détaillée
- Vue de la modal avec toutes les statistiques

## 🎯 Améliorations futures

- [ ] Ajout d'un système de recherche/filtrage
- [ ] Favoris/Collection personnelle
- [ ] Support des générations 2-9
- [ ] Mode sombre
- [ ] Animations sonores
- [ ] Export de la collection en PDF

## 👨‍💻 Auteur

**Gagz71**
- GitHub: [@Gagz71](https://github.com/Gagz71)
- Portfolio: [En construction]

## 📄 Licence

Ce projet est sous licence MIT. Les images et noms Pokémon sont la propriété de Nintendo/Game Freak/Creatures Inc.

## 🙏 Remerciements

- [PokeAPI](https://pokeapi.co/) pour l'API complète et gratuite
- Nintendo/Game Freak pour l'univers Pokémon
- La communauté open-source pour les ressources et inspirations

---

⭐ **N'hésitez pas à laisser une étoile si ce projet vous plaît !**