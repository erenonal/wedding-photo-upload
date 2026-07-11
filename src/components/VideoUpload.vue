<template>
  <div class="upload-card">
    <div class="icon">
      <Video :size="42" />
    </div>

    <h2>Video Gönder</h2>

    <p>Videolar WhatsApp üzerinden gönderilecektir.</p>

    <input
      ref="input"
      hidden
      type="file"
      multiple
      accept="video/*"
      @change="sendWhatsapp"
    />

    <button @click="input.click()">Video Seç</button>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { Video } from "lucide-vue-next";

const input = ref();

const sendWhatsapp = () => {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER;

  const text = `Merhaba İrem ve Eren,

Nişanınıza ait videoları gönderiyorum.

❤️`;

  window.open(
    `https://wa.me/${number}?text=${encodeURIComponent(text)}`,

    "_blank",
  );
};
</script>

<style scoped>
.upload-card {
  background: white;
  padding: 30px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

button {
  margin-top: 20px;
  padding: 12px 24px;
  cursor: pointer;
}
</style>
