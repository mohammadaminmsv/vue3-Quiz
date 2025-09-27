<!-- <script setup>
import { ref } from "vue";

const showModal = ref(false);
const newNote = ref("");

const notes = ref([
  {
    id: 1,
    text: "sds",
    color: "red",
    date: " 2025",
  },
]);
const addNote = () => {
  notes.value.push({
    id: Math.random(),
    text: newNote.value,
    color: "red",
    date: new Date(),
  });
  showModal.value = false
  newNote.value = ""
};
</script>
<template>
  <main>
    <div v-if="showModal" class="overlay">
      <div class="modal">
        <p @click="showModal = false">x</p>
        <textarea v-model="newNote" />
        <button @click="addNote">Add Note</button>
      </div>
    </div>
    <div class="container">
      <header>
        <h1>Notes</h1>
        <button @click="showModal = true">+</button>
      </header>
      <div class="cards-container">
        <div
          v-for="note in notes"
          class="card"
          :style="{ backgroundColor: note.color }"
        >
          <p class="main-text">{{ note.text }}</p>
          <p class="date">{{ note.date }}</p>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 1000px;
  padding: 10px;
  margin: 0 auto;
}

h1 {
  font-weight: bold;
  margin-bottom: 25px;
  font-size: 75px;
}

.card {
  width: 225px;
  height: 225px;
  background-color: rgb(237, 182, 44);
  padding: 10px;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-right: 20px;
  margin-bottom: 20px;
}

.main-text {
  line-height: 1.25;
  font-size: 17.5px;
  font-weight: bold;
}

.date {
  font-size: 12.5px;
  margin-top: auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

header button {
  border: none;
  padding: 10px;
  width: 50px;
  height: 50px;
  cursor: pointer;
  background-color: rgb(21, 20, 20);
  border-radius: 1000px;
  color: white;
  font-size: 20px;
}
.cards-container {
  display: flex;
  flex-wrap: wrap;
}

.overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.77);
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

main {
  height: 100vh;
  width: 100vw;
}

.modal {
  width: 750px;
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  position: relative;
  display: flex;
  flex-direction: column;
}

.modal button {
  padding: 10px 20px;
  font-size: 20px;
  width: 100%;
  background-color: blueviolet;
  border: none;
  color: white;
  cursor: pointer;
  margin-top: 15px;
}

.modal p {
  margin-left: auto;
  font-size: 20px;
  z-index: 100000;
  cursor: pointer;
}

textarea {
  width: 100%;
  height: 200px;
  padding: 5px;
  font-size: 20px;
}
</style> -->

<script setup>
import q from "./data/quiez.json";
import Card from "./component/Card.vue";
import Nav from "./component/Nav.vue";
import { RouterView } from "vue-router";
import { ref, watch } from "vue";
const quizes = ref(q);
const search = ref("");
watch(search, () => {
  quizes.value = q.filter((quiz) =>
    quiz.name.toLowerCase().includes(search.value.toLowerCase())
  );
});
</script>

<template>
  <main id="container">
    <Nav />
    <RouterView />
    <!-- <header>
      <label>quies = </label>
      <input id="search" v-model.trim()="search" type="text" />
    </header> -->
    <div id="option-container">
      <!-- <Card v-for="quiz in quizes" :key="quiz.id" :quiz="quiz" /> -->
      <!-- <div class="card" v-for="quies in quizes" id="card">
        <img alt="math" :src="quies.img" />
        <span id="description">
          <h2>{{ quies.name }}</h2>
          <span class="card-text"></span>
        </span>
      </div> -->
    </div>
  </main>
</template>

<style lang="css" scoped>
#container {
  margin-left: 10%;
  margin-right: 10%;
}
#option-container {
  margin-top: 10px;
}
header {
  background-color: beige;
  padding: 10px;
  border-radius: 25px;
}
#search {
  border-radius: 15px;
  border-color: blue;
  padding-left: 10px;
  padding-right: 10px;
}
#card {
  width: 310px;
  overflow: hidden;
}
.card {
  width: 310px;
  overflow: hidden;
  border-radius: 2%;
  box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 35px;
  margin-right: 20px;
  cursor: pointer;
}

.card img {
  width: 100%;
  height: 190px;
  margin: 0;
}

.card .card-text {
  padding: 0 5px;
}

.card .card-text h2 {
  font-weight: bold;
}
</style>
