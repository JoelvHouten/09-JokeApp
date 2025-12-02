Blok 2 - Opdracht 2 

# JokeApp — Vue 3 + TypeScript

Een kleine Vue.js-applicatie waarin je grappen kunt ophalen via de **JokeAPI**, je eigen grappen kunt toevoegen en favoriete grappen kunt beheren via **localStorage**. De app gebruikt **Vue Router**, **TypeScript**, component-gebaseerde opbouw en een eenvoudige styleguide.

## Screenshot van de App

![Screenshot van de app](public/screenshot.png)

## ✨ Functionaliteiten

- Willekeurige grappen ophalen via de **JokeAPI**
- Grappen filteren op categorie, taal, type en flags
- Grappen opslaan als favoriet (localStorage)
- Grappen beoordelen met sterren (1 t/m 5)
- Eigen grappen toevoegen en opslaan
- Favorieten en eigen grappen bekijken
- Navigeren tussen pagina’s met **Vue Router**

## 📄 Pagina's (Views)

- **Home** – Haal nieuwe grappen op en filter ze
- **Favorieten** – Toon opgeslagen favoriete grappen
- **Nieuwe Grap** – Voeg je eigen grap toe en bekijk de lijst
- **Over** – Informatie over de app en gebruikte technieken

## 🛠️ Gebruikte technologieën

- **Vue 3** met Composition API  
- **TypeScript**
- **Vue Router**
- **JokeAPI (https://v2.jokeapi.dev)**
- **localStorage** voor favorieten en ratings
- **Computed properties, watchers en lifecycle hooks**


## 🚀 Installatie

#### Dependencies installeren
```sh
npm install
```

#### Start development server 
```sh
npm run dev
```

## 💡 Over dit project

Dit project is bedoeld om te oefenen met API’s, TypeScript, componentarchitectuur, routing en statebeheer via localStorage. De app volgt een eenvoudige styleguide voor consistent ontwerp.