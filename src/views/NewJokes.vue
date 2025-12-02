<script setup lang="ts">
import { ref, onMounted } from "vue"
import { JokeAPI, JokeType, JokeCategory, JokeFlag, JokeLanguage } from "@bitstep/jokeapi"
import type { JokeSingle } from "../types/joke"
import JokeCard from "../components/JokeCard.vue"

// Verbinden met de API
const jokeApi = new JokeAPI()
const loading = ref(false)

// variables voor filters
const selectedCategory = ref<JokeCategory>(JokeCategory.ANY)
const selectedLanguage = ref<JokeLanguage>(JokeLanguage.English)
const safeMode = ref(false)
const searchTerm = ref("")
const selectedFlags = ref<JokeFlag[]>([]) // nsfw, racist, etc

// Joke variable is of een joke met het type String uit de interface of null wanneer er nog geen grap geladen is
const joke = ref<JokeSingle | null>(null)

// Asynchroon laden van de grap dit zorgt ervoor dat je de UI kunt blijven gebruiken.
async function loadJoke() {
  loading.value = true
  try {
    // await is wachten op netwerkcall(HTTP request). Daarna haal een grap op met de aangemaakte interface
    const j = await jokeApi.getJoke(
      [selectedCategory.value],   // categorie
      selectedFlags.value,        // flags uitsluiten
      JokeType.SINGLE,            // alleen single jokes
      selectedLanguage.value,     // taal
      searchTerm.value,           // bevat zoekwoord
      1,                          // hoeveelheid
      safeMode.value              // safe-mode ja/nee
    )
    joke.value = j as JokeSingle
  } catch (err) {
    // Als het niet lukt om een grap te laden console error
    console.error("Error:", err)
    joke.value = null
  }
  loading.value = false
}

// Wanneer de pagina geladen wordt gelijk een grap laden
onMounted(() => {
  loadJoke()
})
</script>

<template>
  <main class="page">
    <section>
      <h1>Laad een grap 🤣</h1>
      <p>Welkom bij de Joke App. Deze site maakt gebruik van de JokeApi v2 om grappen op te halen. Gebruik het filter om bepaalde grappen uit te sluiten. Klik op het hartje om de grap op te slaan als favoriet.</p>

      <div class="filters">

        <div class="filter-group">
          <label>Categorie</label>
          <select v-model="selectedCategory">
            <option :value="JokeCategory.ANY">Alle</option>
            <option :value="JokeCategory.PROGRAMING">Programming</option>
            <option :value="JokeCategory.MISC">Misc</option>
            <option :value="JokeCategory.DARK">Dark</option>
            <option :value="JokeCategory.PUN">Pun</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Taal</label>
          <select v-model="selectedLanguage">
            <option :value="JokeLanguage.English">Engels</option>
            <option :value="JokeLanguage.German">Duits</option>
            <option :value="JokeLanguage.French">Frans</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Zoekwoord</label>
          <input type="text" v-model="searchTerm" placeholder="Bijv: 'dog', 'Java'..." />
        </div>

        <div class="filter-group checkbox">
          <label><input type="checkbox" v-model="safeMode" /> Safe mode</label>
        </div>

        <div class="filter-group checkbox">
          <label><input type="checkbox" value="nsfw" v-model="selectedFlags" />Exclude NSFW</label>
          <label><input type="checkbox" value="racist" v-model="selectedFlags" />Exclude Racist</label>
          <label><input type="checkbox" value="sexist" v-model="selectedFlags" />Exclude Sexist</label>
        </div>

        <button class="primary" @click="loadJoke" :disabled="loading">
          {{ loading ? "Laden..." : "Nieuwe grap" }}
        </button>
      </div>

      <JokeCard v-if="joke" :joke="joke" />
    </section>
  </main>
</template>


<style scoped>
.page {
  margin: auto;
}

.filters {
  background: var(--color-bg);
  padding: 1rem;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 160px;
}

.filter-group.checkbox {
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-size: var(--subtext);
  color: var(--color-subtext);
}

select,
input[type="text"] {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: var(--radius);
  font-size: var(--body);
  font-family: var(--font-main);
}

input[type="checkbox"] {
  margin-right: 6px;
}

.primary {
  background: var(--color-primary);
  border: none;
  padding: 0.7rem 1.2rem;
  border-radius: var(--radius);
  color: white;
  font-weight: bold;
  cursor: pointer;
  align-self: flex-end;
  margin-left: auto;
}

.primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .page {
    width: 90%;
  }
  .filters {
    flex-direction: column;
  }
}
</style>