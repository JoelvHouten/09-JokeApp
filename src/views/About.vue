<script setup lang="ts">
</script>

<template>
  <main class="page">
    <h1>Over Jokes App ⭐</h1>

    <section class="card">
      <h2>Wat is dit?</h2>
      <p>
        Deze webapp toont willekeurige grappen door gebruik te maken van de <strong>JokeAPI v2</strong>.
      </p>
      <p>
        Je kunt nieuwe grappen laden, favoriete grappen opslaan en later bekijken. Ook is het mogelijk een eigen grap toe te voegen.
      </p>
    </section>

    <section class="card">
      <h2>Gebruikte technieken</h2>
      <ul>
        <li><strong>Vue 3</strong> – Composition API, Reactieve states, onMounted, Watch, Props, v-if/for/show</li>
        <li><strong>TypeScript</strong> – Types definieren, API responses</li>
        <li><strong>Vue Router</strong> – Pagina navigatie</li>
        <li><strong>JokeAPI Wrapper (@bitstep/jokeapi)</strong> – Voor interactie met JokeAPI v2</li>
        <li><strong>LocalStorage JSON</strong> – Om favoriete en eigen grappen op te slaan</li>
      </ul>
    </section>

    <section class="card">
      <h2>JokeAPI v2</h2>
      <p>
        De gebruikte wrapper (<code>@bitstep/jokeapi</code>) maakt het makkelijk om 
        grappen op te halen zonder zelf URL's te bouwen. Je kunt categorieën, talen, 
        type jokes en blacklist-flags instellen.
      </p>

      <p>Voorbeeld van een API-call:</p>

      <pre class="code-block">
        const api = new JokeAPI()

        const joke = await api.getRandomJoke({
          type: "single",
          blacklistFlags: ["nsfw", "racist", "sexist"]
        })
      </pre>

      <p>
        De API ondersteund ook tweedelige grappen maar in deze app gebruiken we <strong>alleen single jokes</strong>
      </p>
    </section>

    <section class="card">
      <h2>Vue & Typescript</h2>
      <p>
        In deze app maken we gebruik van de <strong>Composition API</strong>. Hiermee kunnen we reactiefe state aanmaken met <strong>ref()</strong>, functies groeperen per logische taak, en lifecycle hooks zoals <strong>onMounted()</strong> gebruiken om code uit te voeren wanneer een component wordt geladen.
      </p>
      <p>
        De <strong>Vue Router</strong> wordt gebruikt voor navigatie tussen pagina’s en gebruiken we <strong>props</strong> om data door te geven tussen componenten.
      </p>
      <p>
        Ook maakt het project gebruik van <strong>TypeScript</strong> om de API-gegevens nauwkeurig te definieren. Met een <strong>interface</strong> zoals JokeSingle leggen we exact vast hoe een grap eruitziet, welke velden aanwezig moeten zijn en welke datatypen deze velden hebben. Hierdoor wordt de code <strong>veiliger</strong>, krijg je <strong>betere autocompletion</strong> in de editor en worden fouten vroegtijdig opgemerkt.
      </p>
    </section>

    <section class="card">
      <h2>Waarom deze app?</h2>
      <p>
        Dit project is bedoeld als oefening via in Vue 3, TypeScript, component-architectuur
        en API-integratie.
      </p>
      <p>
        Daarnaast leer ik werken met reactiviteit, props, watchers en opslaan en laden via localStorage.
      </p>
    </section>

  </main>
</template>

<style scoped>
.page {
  margin: 0 auto;
}

.card {
  background: var(--color-bg);
  padding: 20px 50px 20px 50px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  margin-bottom: 20px
}

ul {
  padding-left: 20px;
  line-height: 1.6;
}

li{
    list-style-type: none;
}

.code-block {
  background: #cccccc;
  padding: 12px;
  border-radius: var(--radius);
  font-size: 0.9rem;
  overflow-x: auto;
  text-align: left;
  margin: auto;
  max-width: 450px;
}
</style>
