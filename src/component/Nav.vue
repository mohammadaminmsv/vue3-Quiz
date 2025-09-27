<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <div>
    <RouterLink class="links" active-class="active" to="/card">card</RouterLink>
    <RouterLink class="links" active-class="active" to="/about"
      >about</RouterLink
    >
    <RouterLink class="links" active-class="active" to="/cars">cars</RouterLink>
    <RouterLink class="links" active-class="active" to="/quiz">quiz</RouterLink>
  </div>
</template>
<style scoped>
.active {
  color: blueviolet;
  background-color: aqua;
}
.links {
  margin: 10px;
}
</style>
