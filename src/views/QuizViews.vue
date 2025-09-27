<script setup>
// import { defineProps } from "vue";

// const { quiz } = defineProps(["quiz"]);
import { ref } from "vue";
import q from "../data/quiez.json";
const quizes = ref(q);
import Card from "../component/Card.vue";
</script>

<template>
  <div class="card">
    <div id="option-container">
      <Card v-for="quiz in quizes" :key="quiz.id" :quiz="quiz" />
      <!-- <div class="card" v-for="quies in quizes" id="card">
        <img alt="math" :src="quies.img" />
        <span id="description">
          <h2>{{ quies.name }}</h2>
          <span class="card-text"></span>
        </span>
      </div> -->
    </div>
  </div>
</template>

<style scoped>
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
