<script setup>
import { RouterLink, RouterView, useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <div class="brand">
        <div class="logo">SC</div>
        <div class="brand-text">
          <div class="title">StageCraft Hub</div>
          <div class="subtitle">Project 2 — Vue SPA</div>
        </div>
      </div>

      <nav class="nav">
        <RouterLink to="/" class="link" :class="{ active: route.path === '/' }">Home</RouterLink>
        <RouterLink to="/blog" class="link" :class="{ active: route.path.startsWith('/blog') }">Blog</RouterLink>
        <RouterLink to="/login" class="link" :class="{ active: route.path.startsWith('/login') }">Login</RouterLink>
        <RouterLink to="/signup" class="link" :class="{ active: route.path.startsWith('/signup') }">Signup</RouterLink>
        <RouterLink to="/contact" class="link" :class="{ active: route.path.startsWith('/contact') }">Contact</RouterLink>
      </nav>
    </header>

    <main class="main">
      <RouterView />
    </main>

    <footer class="footer">
      <span>© {{ new Date().getFullYear() }} StageCraft Hub</span>
    </footer>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: #f6f6f6;
  color: #111;
  font-family: Arial, Helvetica, sans-serif;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 5;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #e9e9e9;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid #111;
  display: grid;
  place-items: center;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.brand-text .title {
  font-weight: 800;
  letter-spacing: 0.3px;
}
.brand-text .subtitle {
  opacity: 0.7;
  font-size: 12px;
  margin-top: 2px;
}

.nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

.link {
  text-decoration: none;
  color: #111;
  border: 1px solid transparent;
  padding: 8px 10px;
  border-radius: 10px;
  opacity: 0.85;
}

.link:hover {
  border-color: #ddd;
  background: #fff;
}

.link.active {
  border-color: #111;
  background: #fff;
  opacity: 1;
  font-weight: 700;
}

.main {
  width: min(980px, 100%);
  margin: 0 auto;
  padding: 22px 18px 40px;
}

.footer {
  border-top: 1px solid #e9e9e9;
  padding: 18px;
  text-align: center;
  opacity: 0.65;
  font-size: 12px;
}
</style>
