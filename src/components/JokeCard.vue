<script setup lang="ts">
import type { JokeSingle } from "../types/joke"
import { ref, watch } from "vue"

// Verwachte props definieren
const props = defineProps<{
  joke: JokeSingle | null
}>()

// Favoriet variable reactief maken
const isFavourite = ref(false)

// Rating variable
const rating = ref(0)

// In de gaten houden of er een nieuwe grap geladen is en of dit een favoriet is. Gelijk bij laden van de pagina beginnen met immediate: true
watch(
  () => props.joke?.id,
  () => {
    if (!props.joke) return
    // Lees alle favorieten uit de localstorage zet favorieten of true
    const favs = JSON.parse(localStorage.getItem("favourites") || "[]")
    isFavourite.value = favs.includes(props.joke.id)

    const storedRatings = JSON.parse(localStorage.getItem("ratings") || "{}")
    rating.value = storedRatings[props.joke.id] || 0
  },
  { immediate: true }
)

function toggleFavourite() {
  if (!props.joke) return

  const favs = JSON.parse(localStorage.getItem("favourites") || "[]")

  const exists = favs.find((f: JokeSingle) => f.id === props.joke!.id)

  if (exists) {
    // verwijderen van een grap uit de favorieten
    const updated = favs.filter((f: JokeSingle) => f.id !== props.joke!.id)
    localStorage.setItem("favourites", JSON.stringify(updated))
    isFavourite.value = false
  } else {
    // Toevoegen van een grap aan favorieten.
    favs.push(props.joke)
    localStorage.setItem("favourites", JSON.stringify(favs))
    isFavourite.value = true
  }
}
function setRating(stars: number) {
  rating.value = stars

  const storedRatings = JSON.parse(localStorage.getItem("ratings") || "{}")
  storedRatings[props.joke!.id] = stars
  localStorage.setItem("ratings", JSON.stringify(storedRatings))
}

</script>

<template>
  <!-- Article alleen laden als er een joke aanwezig is -->
  <article v-if="props.joke" class="card">
    <!-- props.joke - meegegeven object  props.joke.joke - Daadwerkelijke grap string -->
    <p class="joke">{{ props.joke.joke }}</p>

    <!-- Rating met sterren -->
    <div class="rating">
      <span
        v-for="n in 5"
        :key="n"
        class="star"
        :class="{ active: n <= rating }"
        @click="setRating(n)"
      >
        ★
      </span>
    </div>

    <!-- Functie favoriet toevoegen uitvoeren button click en controleren of deze al favoriet is zo niet UI aanpassen -->
    <button class="fav-btn" @click="toggleFavourite">
      <span v-if="isFavourite">❤️</span>
      <span v-else>🤍</span>
    </button>
  </article>
</template>

<style scoped>
.card {
  padding: 1.5rem;
  background: var(--color-bg);
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,.1);
  color: #212121;
  font-size: 1.1rem;
}

.fav-btn {
  margin: 0px 0px 10px 0px;
  background: none;
  border: none;
  font-size: 1.6rem;
  cursor: pointer;
  color: #FF5252;
  background: white;
}

.fav-btn:hover{
  background: #ff52522c;
}

.rating {
  margin-bottom: 1rem;
}

.star {
  font-size: 3rem;
  cursor: pointer;
  color: #cccccc;
  margin-right: 4px;
  transition: 0.15s;
}

.star.active {
  color: gold;
}

.star:hover {
  transform: scale(1.2);
}
</style>
