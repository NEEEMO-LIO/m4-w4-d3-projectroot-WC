<script setup>
import { computed } from "vue";
import { useRoute, RouterLink } from "vue-router";

const route = useRoute();
const id = computed(() => route.params.id);


const post = computed(() => ({
  id: id.value,
  category: "StageCraft",
  title: `Sample Post ${id.value}`,
  body:
    "This is a placeholder blog detail page. Next, we can fetch the real post from the API and display it here.",
}));
</script>

<template>
  <main class="wrap">
    <section class="card">
      <div class="top">
        <RouterLink class="back" to="/blog">← Back</RouterLink>
        <span class="pill">{{ post.category }}</span>
      </div>

      <h1 class="title">{{ post.title }}</h1>
      <div class="hero">IMAGE / BANNER</div>

      <p class="body">{{ post.body }}</p>
    </section>
  </main>
</template>

<style scoped>
.wrap{min-height:60vh;display:grid;place-items:start center;padding:24px}
.card{width:min(920px,100%);background:#fff;border:1px solid #e6e6e6;border-radius:14px;padding:18px;box-shadow:0 8px 18px rgba(0,0,0,.06)}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
.back{text-decoration:none;color:#111;border:1px solid #111;padding:6px 10px;border-radius:10px}
.pill{border:1px solid #ddd;border-radius:999px;padding:4px 10px;opacity:.8}
.title{margin:8px 0 12px;font-size:28px}
.hero{height:220px;border-radius:14px;background:#ddd;display:grid;place-items:center;margin-bottom:14px;color:#333}
.body{opacity:.85;line-height:1.6;margin:0}
</style>
