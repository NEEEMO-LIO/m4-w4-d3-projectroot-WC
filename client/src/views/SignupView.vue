<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const username = ref("");
const email = ref("");
const password = ref("");

const loading = ref(false);
const success = ref("");
const error = ref("");

async function submitSignup() {
  loading.value = true;
  success.value = "";
  error.value = "";

  try {
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        username: username.value,
        email: email.value,
        password: password.value,
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      error.value = data?.message || `HTTP ${res.status}`;
      return;
    }

    success.value = `Signup success: ${data?.user?.email || "OK"} (redirecting...)`;

    // Optional: clear inputs
    username.value = "";
    email.value = "";
    password.value = "";

    setTimeout(() => router.push("/blog"), 600);
  } catch (e) {
    error.value = e?.message || String(e);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="wrap">
    <h1>Create an Account</h1>
    <p class="intro">Please fill in the form to register.</p>

    <form class="form" @submit.prevent="submitSignup">
      <input v-model.trim="username" placeholder="Username" minlength="3" required />
      <input v-model.trim="email" placeholder="Email" type="email" required />
      <input v-model="password" placeholder="Password" type="password" minlength="6" required />

      <button class="submit" :disabled="loading">
        {{ loading ? "Submitting..." : "Sign up" }}
      </button>

      <p v-if="success" class="ok">{{ success }}</p>
      <p v-if="error" class="bad">{{ error }}</p>
    </form>

    <p class="login-link">
      Already have an account?
      <RouterLink to="/login">Login</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.wrap { max-width: 420px; margin: 0 auto; }
.intro { opacity: 0.75; }
.form { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
input { padding: 10px 12px; border: 1px solid #ddd; border-radius: 10px; }
.submit { padding: 10px 12px; border: 1px solid #111; background: transparent; border-radius: 10px; font-weight: 700; cursor: pointer; }
.submit:disabled { opacity: 0.5; cursor: not-allowed; }
.login-link { margin-top: 16px; font-size: 14px; }
.ok { margin: 0; color: #1a7f37; font-size: 13px; }
.bad { margin: 0; color: #b42318; font-size: 13px; }
</style>
