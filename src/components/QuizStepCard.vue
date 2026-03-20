<template>
  <div class="quiz-card">
    <div class="quiz-progress">
      <span
        v-for="n in total"
        :key="n"
        :class="['dot', { active: n <= step }]"
      ></span>
    </div>

    <h2>{{ title }}</h2>
    <p>{{ subtitle }}</p>

    <div class="quiz-options">
      <button
        v-for="option in options"
        :key="option"
        class="quiz-option"
        :class="{ selected: modelValue === option }"
        @click="$emit('update:modelValue', option)"
      >
        {{ option }}
      </button>
    </div>

    <div class="quiz-actions">
      <button v-if="showBack" class="secondary" @click="$emit('back')">
        Retour
      </button>
      <button class="primary" @click="$emit('next')">Continuer</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String,
  options: Array,
  step: Number,
  total: Number,
  modelValue: String,
  showBack: Boolean,
});

defineEmits(['update:modelValue', 'next', 'back']);
</script>
