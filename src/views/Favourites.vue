<script setup lang="ts">
import { ref, onMounted } from "vue"
import type { JokeSingle } from "../types/joke"

// type definitie die later wordt gevuld met de favorieten die in de local storage zijn opgeslagen
const favourites = ref<JokeSingle[]>([])
const ratings = ref<Record<number, number>>({})
const loading = ref(true)

// Laad alle favorieten uit localstorage
function loadFavourites() {
  loading.value = true

  const favs: JokeSingle[] = JSON.parse(localStorage.getItem("favourites") || "[]")
  ratings.value = JSON.parse(localStorage.getItem("ratings") || "{}")

  // rating toevoegen als die ontbreekt
  favourites.value = favs.map(f => ({
    ...f,
    rating: ratings.value[f.id] ?? f.rating ?? 0
  }))

  loading.value = false
}

// Functie om een favoriet te verwijderen uit de localstorage
function removeFavourite(id: number) {
  const favs: JokeSingle[] = JSON.parse(localStorage.getItem("favourites") || "[]")
  const updated = favs.filter(f => f.id !== id)
  localStorage.setItem("favourites", JSON.stringify(updated))

  favourites.value = favourites.value.filter(j => j.id !== id)
}

// Gelijk laden wanneer de pagina favorieten wordt geopend
onMounted(() => {
  loadFavourites()
})
</script>

<template>
  <main class="page">
    <h1>Favorieten ❤️</h1>

    <p v-if="loading" class="loading">Favorieten Laden...</p>

    <!-- Mocht er nog geen favorieten lokaal opgeslagen zijn dan melding -->
    <p v-else-if="favourites.length === 0" class="empty">
      Je hebt nog geen favoriete grappen opgeslagen.
    </p>

    <section v-else class="jokes-grid">
      <!-- Loop om alle favorieten te tonen en te verwijderen gebasseerd op id in de lijst-->
      <article v-for="j in favourites" :key="j.id" class="card">
        <div class="content-row">
          <p class="joke">{{ j.joke }}</p>

          <!-- alleen tonen, niet klikbaar -->
          <div class="rating">
            <span
              v-for="n in 5"
              :key="n"
              class="star"
              :class="{ active: n <= (ratings[j.id] ?? j.rating ?? 0) }"
            >
              ★
            </span>
          </div>

          <button class="remove-btn" @click="removeFavourite(j.id)" aria-label="Remove favourite">
            ❌
          </button>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.page {
  margin: 0 auto;
}

.loading,
.empty {
  color: var(--color-subtext);
  font-size: var(--body);
}

.jokes-grid {
  display: grid;
  gap: 20px;
}

.card {
  background: var(--color-bg);
  padding: 20px;
  min-height: 90px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
}

.content-row {
  width: 100%;
}

.joke {
  font-size: var(--body);
  color: var(--color-text);
  flex: 1;
  word-break: break-word;
}

.remove-btn {
  background: white;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.remove-btn:hover {
  transform: scale(1.2);
}

.rating {
  margin-top: 0.5rem;
}

.star {
  font-size: 3rem;
  color: #cccccc;
}

.star.active {
  color: gold;
}
</style>
