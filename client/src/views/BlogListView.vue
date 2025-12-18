<template>
  <section class="card">
    <h1>Blog</h1>
    <p class="muted">Blog list placeholder (CRUD will be added later).</p>

    <ul class="list">
      <li v-for="i in 3" :key="i" class="item">
        <span class="title">Sample Post {{ i }}</span>
        <RouterLink class="link" :to="`/blog/${i}`">Read</RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.card{background:#fff;border:1px solid #e6e6e6;border-radius:14px;padding:16px}
.muted{opacity:.7;margin:6px 0 12px}
.list{padding:0;margin:0;list-style:none;display:grid;gap:10px}
.item{display:flex;justify-content:space-between;align-items:center;border:1px solid #eee;border-radius:12px;padding:10px 12px}
.title{font-weight:700}
.link{text-decoration:none;border:1px solid #111;padding:6px 10px;border-radius:10px;color:#111}
</style>
