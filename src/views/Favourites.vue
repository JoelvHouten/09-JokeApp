<script setup lang="ts">
import { ref, onMounted } from "vue"
import type { JokeSingle } from "../types/joke"

// type definitie die later wordt gevuld met de favorieten die in de local storage zijn opgeslagen
const favourites = ref<JokeSingle[]>([])
const loading = ref(true)

// Laad alle favorieten uit localstorage
function loadFavourites() {
  loading.value = true

  const favs: JokeSingle[] = JSON.parse(localStorage.getItem("favourites") || "[]")

  favourites.value = favs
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
    <h1>Favourites ❤️</h1>

    <p v-if="loading" class="loading">Loading favourites...</p>

    <!-- Mocht er nog geen favorieten lokaal opgeslagen zijn dan melding -->
    <p v-else-if="favourites.length === 0" class="empty">
      Je hebt nog geen favoriete grappen opgeslagen.
    </p>

    <section v-else class="jokes-grid">
      <!-- Loop om alle favorieten te tonen en te verwijderen gebasseerd op id in de lijst-->
      <article v-for="j in favourites" :key="j.id" class="card">
        <div class="content-row">
          <p class="joke">{{ j.joke }}</p>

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
  width: min(1200px, 90%);
  margin: 0 auto;
  padding: 20px;
}

h1 {
  font-size: var(--h1);
  color: var(--color-primary);
  margin-bottom: 20px;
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
  background: white;
  padding: 20px;
  min-height: 90px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
}

.content-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 15px;
}

.joke {
  font-size: var(--body);
  color: var(--color-text);
  flex: 1;
  word-break: break-word;
}

.remove-btn {
  background: transparent;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.remove-btn:hover {
  transform: scale(1.2);
}
</style>
