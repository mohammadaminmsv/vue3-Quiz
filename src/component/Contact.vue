<script setup>
import { defineProps } from "vue";

const { model } = defineProps(["model"]);
</script>

<template>
  <h1>contact info</h1>
  {{ model.content.dealer }} :
  {{ model.content.number }}
</template>
