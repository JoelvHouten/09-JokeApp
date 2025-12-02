<script setup lang="ts">
import { ref, onMounted } from "vue"

const customJoke = ref("")
const customJokes = ref<any[]>([])
const error = ref("")
const success = ref("")

function loadCustomJokes() {
  customJokes.value = JSON.parse(localStorage.getItem("customJokes") || "[]")
}

function saveCustomJokes() {
  localStorage.setItem("customJokes", JSON.stringify(customJokes.value))
}

function saveFavourites(list: any[]) {
  localStorage.setItem("favourites", JSON.stringify(list))
}

function updateJokeEverywhere(updated: any) {
  const c = JSON.parse(localStorage.getItem("customJokes") || "[]")
  const updatedCustom = c.map((j: any) =>
    j.id === updated.id ? updated : j
  )
  localStorage.setItem("customJokes", JSON.stringify(updatedCustom))

  const f = JSON.parse(localStorage.getItem("favourites") || "[]")
  const updatedFavs = f.map((j: any) =>
    j.id === updated.id ? updated : j
  )
  localStorage.setItem("favourites", JSON.stringify(updatedFavs))

  customJokes.value = updatedCustom
}

function addCustomJoke() {
  if (!customJoke.value.trim()) {
    error.value = "Voer een grap in."
    return
  }

  error.value = ""

  const newJoke = {
    error: false,
    category: "User",
    type: "single",
    joke: customJoke.value.trim(),
    flags: {
      nsfw: false,
      religious: false,
      racist: false,
      sexist: false,
      political: false,
      explicit: false
    },
    id: Date.now(),
    safe: true,
    lang: "en",
    rating: 0
  }

  customJokes.value.push(newJoke)
  saveCustomJokes()

  success.value = "Grap opgeslagen!"
  customJoke.value = ""
}

function isFavourite(jokeId: number) {
  const favs = JSON.parse(localStorage.getItem("favourites") || "[]")
  return favs.some((f: any) => f.id === jokeId)
}

function toggleFavourite(joke: any) {
  const favs = JSON.parse(localStorage.getItem("favourites") || "[]")
  const exists = favs.find((f: any) => f.id === joke.id)

  if (exists) {
    const updated = favs.filter((f: any) => f.id !== joke.id)
    saveFavourites(updated)
  } else {
    favs.push(joke)
    saveFavourites(favs)
  }

  updateJokeEverywhere(joke)
}

function rateJoke(joke: any, stars: number) {
  joke.rating = stars
  updateJokeEverywhere(joke)
}

function deleteJoke(id: number) {
  customJokes.value = customJokes.value.filter(j => j.id !== id)
  saveCustomJokes()

  const favs = JSON.parse(localStorage.getItem("favourites") || "[]")
  saveFavourites(favs.filter((f: any) => f.id !== id))
}

onMounted(() => {
  loadCustomJokes()
})
</script>


<template>
  <main class="page">
    <h1>Eigen grap toevoegen ✍️</h1>

    <textarea v-model="customJoke" placeholder="Typ je grap hier..."></textarea>
    <button @click="addCustomJoke">Toevoegen</button>

    <p class="error" v-if="error">{{ error }}</p>
    <p class="success" v-if="success">{{ success }}</p>

    <h1>Jouw grappen</h1>

    <section class="list" v-if="customJokes.length > 0">
      <article v-for="j in customJokes" :key="j.id" class="card">

        <p class="joke">{{ j.joke }}</p>

        <button class="fav-btn" @click="toggleFavourite(j)">
          <span v-if="isFavourite(j.id)">❤️</span>
          <span v-else>🤍</span>
        </button>
        <button class="delete-btn" @click="deleteJoke(j.id)">🗑️</button>

        <div class="rating">
          <span
            v-for="n in 5"
            :key="n"
            class="star"
            :class="{ active: n <= j.rating }"
            @click="rateJoke(j, n)"
          >
            ★
          </span>
        </div>
      </article>
    </section>

    <p v-else class="empty">Je hebt nog geen eigen grappen toegevoegd.</p>
  </main>
</template>

<style scoped>
.page {
  margin: 0 auto;
}

textarea {
  width: 98%;
  height: 120px;
  padding: 12px;
  font-size: 1rem;
  border-radius: var(--radius);
  border: 1px solid #ddd;
  resize: none;
  background: var(--color-bg);
}

button {
  margin-top: 12px;
  padding: 10px 18px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 1rem;
}
button:hover {
  opacity: 0.85;
}

.list {
  margin-top: 20px;
  display: grid;
  gap: 20px;
}

.card {
  background: var(--color-bg);
  padding: 16px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.joke {
  flex: 1;
  font-size: 1rem;
  word-break: break-word;
}

.fav-btn {
  background: white;
  border: none;
  font-size: 1.6rem;
  cursor: pointer;
}

.fav-btn:hover{
  background: #ff52522c;
}

.rating {
  gap: 3px;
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

.delete-btn {
  background: white;
  border: none;
  cursor: pointer;
  font-size: 1.6rem;
}

.delete-btn:hover {
  background: #fffc5249;
}

.empty {
  color: var(--color-subtext);
}
.error {
  color: red;
}
.success {
  color: green;
}
</style>
