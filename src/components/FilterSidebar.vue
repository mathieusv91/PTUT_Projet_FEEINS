<template>
  <aside class="filters">
    <h3>Filtres</h3>

    <div class="filter-group">
      <h4>Niveau</h4>
      <label><input type="checkbox" /> Débutant</label>
      <label><input type="checkbox" /> Intermédiaire</label>
      <label><input type="checkbox" /> Avancé</label>
    </div>

    <div class="filter-group">
      <h4>Type</h4>
      <label><input type="checkbox" /> Vidéo</label>
      <label><input type="checkbox" /> Quiz</label>
      <label><input type="checkbox" /> PDF</label>
    </div>
  </aside>
</template>

<style scoped>
.filters {
  border: 1px solid #ddd;
  padding: 16px;
  border-radius: 8px;
}

.filter-group {
  margin-top: 16px;
}
</style>
