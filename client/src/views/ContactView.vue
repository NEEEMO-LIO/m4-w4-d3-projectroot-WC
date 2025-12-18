<script setup>
import { ref } from "vue";
const name = ref(""), email = ref(""), message = ref("");
function clearForm(){ name.value=""; email.value=""; message.value=""; }
</script>

<template>
  <section class="wrap">
    <h1>Contact Us</h1>
    <p class="intro">Please reach out using the form below.</p>

    <form class="form">
      <input v-model="name" placeholder="Name" />
      <input v-model="email" placeholder="Email" />
      <textarea v-model="message" placeholder="Message"></textarea>

      <div class="actions">
        <button type="button" @click="clearForm">Clear</button>
        <button type="submit">Send</button>
      </div>
    </form>

    <div class="info">
      <p>Address line</p>
      <p>Phone number</p>
      <p>Email</p>
    </div>
  </section>
</template>

<style scoped>
.wrap { max-width:520px; margin:auto; }
.form { display:flex; flex-direction:column; gap:10px; }
textarea { height:120px; }
.actions { display:flex; justify-content:space-between; }
.info { margin-top:32px; font-size:14px; opacity:.7; }
</style>