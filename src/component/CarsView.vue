<script setup>
import { RouterView, useRoute, useRouter } from "vue-router";
const route = useRoute();
const router = useRouter();
import cars from "../data/cars.json";

const car = cars.find((c) => c.id === parseInt(route.params.id));
const showContact = () => {
  if (car.id === 4) return;
  router.push(`/cars/${car.id}/contact`);
};
</script>

<template>
  <div v-if="car">
    <h2>cars view</h2>
    <h3>{{ car.name }}</h3>
    <h3>{{ car.price }}</h3>
    <h3>{{ car.year }}</h3>
    <button @click="showContact">click me for contact</button>
    <RouterView :model="car" />
  </div>
  <div v-else><h1>car not founds</h1></div>
</template>
