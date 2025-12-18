<script setup>
import { ref } from "vue";
import axios from "axios";

const apiBase =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";

const loading = ref(false);
const result = ref("");
const error = ref("");

async function pingApi() {
  loading.value = true;
  result.value = "";
  error.value = "";

  try {
    const res = await axios.get(`${apiBase}/api/health`, {
      withCredentials: true
    });
    result.value = JSON.stringify(res.data, null, 2);
  } catch (e) {
    error.value =
      e?.response?.data
        ? JSON.stringify(e.response.data, null, 2)
        : (e?.message || "Unknown error");
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="page">
    <header class="header">
      <h1 class="title">StageCraft Hub — Project 2</h1>
      <p class="subtitle">
        Client (Vue SPA) ↔ Server (Express API) connection test
      </p>
    </header>

    <section class="card">
      <div class="row">
        <button class="btn" @click="pingApi" :disabled="loading">
          {{ loading ? "Pinging..." : "Ping /api/health" }}
        </button>

        <span class="hint">
          API Base: <code>{{ apiBase }}</code>
        </span>
      </div>

      <div v-if="result" class="output ok">
        <h3>Response</h3>
        <pre>{{ result }}</pre>
      </div>

      <div v-if="error" class="output bad">
        <h3>Error</h3>
        <pre>{{ error }}</pre>
      </div>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  padding: 24px;
  display: grid;
  place-items: start center;
  background: #f6f6f6;
  color: #111;
  font-family: Arial, Helvetica, sans-serif;
}

.header {
  width: min(920px, 100%);
  margin-bottom: 16px;
}

.title {
  margin: 0 0 6px 0;
  font-size: 28px;
  letter-spacing: 0.5px;
}

.subtitle {
  margin: 0;
  opacity: 0.75;
}

.card {
  width: min(920px, 100%);
  background: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
}

.row {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.btn {
  border: 1px solid #111;
  background: transparent;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.hint {
  opacity: 0.7;
}

code {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 6px;
}

.output {
  margin-top: 14px;
  border-radius: 12px;
  padding: 12px;
  border: 1px solid #e6e6e6;
}

.output h3 {
  margin: 0 0 8px 0;
  font-size: 14px;
  letter-spacing: 0.4px;
  opacity: 0.8;
}

.output pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 13px;
  line-height: 1.4;
}

.ok {
  background: #f7fff7;
}

.bad {
  background: #fff7f7;
}
</style>
