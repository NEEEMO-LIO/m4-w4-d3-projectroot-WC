<template>
  <section>
    <!-- Banner -->
    <div class="banner">
      <div class="banner-inner">
        <input class="search" placeholder="Placeholder" />
        <button class="btn">Button</button>
      </div>
      <div class="banner-label">IMAGE / BANNER</div>
    </div>

    <!-- Intro -->
    <div class="intro">
      <h1>Welcome to StageCraft Hub</h1>
      <p>
        Short intro paragraph. This section mirrors the wireframe text block.
      </p>
    </div>

    <!-- Cards -->
    <div class="cards">
      <div class="card" v-for="i in 3" :key="i">
        <div class="img-placeholder">Image</div>
        <span class="category">Category</span>
        <h3>Blog title heading goes here</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <a class="read-more">Read more</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.banner {
  background:#ddd; height:260px; display:flex; align-items:center; justify-content:center; position:relative;
}
.banner-inner { display:flex; gap:8px; }
.banner-label { position:absolute; bottom:12px; opacity:.6; }
.search { padding:6px; width:180px; }
.btn { padding:6px 12px; }
.intro { margin:24px 0; text-align:center; }
.cards { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
.card { border:1px solid #e6e6e6; padding:12px; background:#fff; }
.img-placeholder { background:#ccc; height:120px; margin-bottom:8px; }
.category { font-size:12px; opacity:.6; }
.read-more { font-size:13px; opacity:.7; }
</style>
