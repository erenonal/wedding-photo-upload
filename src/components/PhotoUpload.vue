<template>
  <div class="upload-card">
    <div class="icon">
      <Camera :size="42" />
    </div>

    <h2>Fotoğraf Yükle</h2>

    <input
      ref="fileInput"
      type="file"
      multiple
      accept="image/*"
      hidden
      @change="selectFiles"
    />

    <button @click="fileInput.click()">Fotoğraf Seç</button>

    <div v-if="files.length" class="preview-list">
      <div v-for="(file, index) in files" :key="index" class="preview">
        <img :src="file.preview" />
      </div>
    </div>

    <button v-if="files.length" class="upload-btn" @click="uploadPhotos">
      Yükle
    </button>

    <div v-if="uploading" class="progress">{{ progress }}%</div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { Camera } from "lucide-vue-next";

const fileInput = ref(null);

const files = ref([]);

const uploading = ref(false);

const progress = ref(0);

const selectFiles = (e) => {
  files.value = [];

  Array.from(e.target.files).forEach((file) => {
    file.preview = URL.createObjectURL(file);

    files.value.push(file);
  });
};

const uploadPhotos = async () => {
  const form = new FormData();

  files.value.forEach((file) => {
    form.append("photos", file);
  });

  uploading.value = true;

  try {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/api/upload/photos`,
      form,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (event) => {
          progress.value = Math.round((event.loaded * 100) / event.total);
        },
      },
    );

    alert("Fotoğraflar başarıyla yüklendi.");

    files.value = [];
  } catch (err) {
    alert("Yükleme başarısız.");
  }

  uploading.value = false;
};
</script>

<style scoped>
.upload-card {
  background: white;
  padding: 30px;
  border-radius: 18px;
  text-align: center;
  margin-top: -30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

button {
  margin-top: 20px;
  padding: 12px 24px;
  cursor: pointer;
}

.preview-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 20px;
}

.preview img {
  width: 100%;
  height: 90px;
  object-fit: cover;
  border-radius: 8px;
}

.progress {
  margin-top: 20px;
  font-weight: bold;
}
</style>
