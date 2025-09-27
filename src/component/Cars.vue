<script setup>
import cars from "../data/cars.json";
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="cars">
    <RouterLink v-for="car in cars" :key="car.id" :to="`/cars/${car.id}`">
      {{ car.name }}
    </RouterLink>
  </div>
</template>

<style scoped>
.caes {
  display: flex;
}
.cars a {
  text-decoration: none;
  color: black;
  width: 100%;
  box-shadow: 1px 1px 1px rgb(100, 100, 100);
  margin: 10px;
}
</style>
