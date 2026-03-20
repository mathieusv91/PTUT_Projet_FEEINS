<template>
<article class="resource-card">
  <div class="resource-top">
    <span class="resource-type">{{ type }}</span>
    <span class="resource-level">{{ niveau }}</span>
  </div>

  <h3>{{ titre }}</h3>
  <p>{{ description }}</p>

  <div class="resource-tags">
    <span v-for="tag in tags" :key="tag">{{ tag }}</span>
  </div>

  <div class="resource-bottom">
    <span>{{ duree }}</span>
    <a href="#">Voir la ressource →</a>
  </div>
</article>
</template>

<script setup>
defineProps({
titre: String,
description: String,
type: String,
niveau: String,
duree: String,
tags: Array,
})
</script>