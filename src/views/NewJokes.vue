<script setup lang="ts">
import { ref, onMounted } from "vue"
import { JokeAPI, JokeType, JokeCategory, JokeLanguage } from "@bitstep/jokeapi"
import type { JokeSingle } from "../types/joke"
import JokeCard from "../components/JokeCard.vue"

// Verbinden met de API
const jokeApi = new JokeAPI()

// Joke variable is of een joke met het type String uit de interface of null wanneer er nog geen grap geladen is
const joke = ref<JokeSingle | null>(null)

// Asynchroon laden van de grap dit zorgt ervoor dat je de UI kunt blijven gebruiken.
async function loadJoke() {
  try {
    // await is wachten op netwerkcall(HTTP request). Daarna haal een grap op met de aangemaakte interface
    const j = await jokeApi.getJoke(
      [JokeCategory.ANY],
      [],
      JokeType.SINGLE,
      JokeLanguage.English,
      "",
      1,
      false
    )

    // Log de joke in de console om te checken voor errors
    console.log("Single joke:", j)
    joke.value = j as JokeSingle
  
    // Als het niet lukt om een grap te laden console error
  } catch (err) {
    console.error("Kon grap niet laden:", err)
  }
}

// Wanneer de pagina geladen wordt gelijk een grap laden
onMounted(() => {
  loadJoke()
})
</script>

<template>
  <section>
    <h1>Nieuwe Grap</h1>
    <p>Welkom bij de Joke App. Deze site maakt gebruik van de JokeApi v2 om grappen op te halen. Gebruik het filter om bepaalde grappen uit te sluiten.</p>
    <!-- Joke alleen renderen als de value niet null is en de joke doorgeven als prop aan JokeCard-->
    <JokeCard v-if="joke" :joke="joke" />
    <button @click="loadJoke">Nieuwe grap</button>
  </section>
</template>
