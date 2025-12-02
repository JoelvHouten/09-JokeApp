<template>
  <nav class="navbar">
    <div class="logo">Jokes App</div>

    <div class="links">
      <router-link to="/NewJokes" class="nav-link">Home</router-link>
      <router-link to="/Favourites" class="nav-link">Favorieten</router-link>
      <router-link to="/OwnJokes" class="nav-link">Nieuwe Grap</router-link>
      <router-link to="/About" class="nav-link">Over</router-link>
    </div>
  </nav>
</template>


<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: var(--color-bg);
  box-shadow: var(--shadow);
  border-radius: var(--radius);
  font-family: var(--font-main);
}

.logo {
  font-size: var(--h2);
  font-weight: 600;
  color: var(--color-primary);
}

.links {
  display: flex;
  gap: 15px;
}

.nav-link {
  text-decoration: none;
  color: var(--color-text);
  font-size: var(--body);
  padding: 6px 0;
  transition: 0.2s ease;
}

.nav-link:hover {
  color: var(--color-primary);
}

.router-link-active {
  color: var(--color-primary);
  font-weight: 600;
  border-bottom: 2px solid var(--color-primary);
  padding-bottom: 3px;
}
</style>