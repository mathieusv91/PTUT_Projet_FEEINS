<template>
<div>
  <AppHeader />

  <main class="form-page container">
    <RouterLink to="/catalogue" class="back-link">← Retour</RouterLink>

    <form class="resource-form">
      <h2>Ajouter une ressource</h2>
      <p>Remplissez le formulaire pour référencer un nouveau grain pédagogique.</p>

      <h3>Informations générales</h3>
      <input type="text" placeholder="Titre du grain" />
      <textarea placeholder="Description courte"></textarea>

      <h3>Classification</h3>
      <div class="form-row">
        <select>
          <option>Type de contenu</option>
          <option>Vidéo</option>
          <option>Quiz</option>
          <option>H5P</option>
          <option>PDF</option>
        </select>

        <select>
          <option>Niveau</option>
          <option>Débutant</option>
          <option>Intermédiaire</option>
          <option>Avancé</option>
        </select>
      </div>

      <input type="text" placeholder="Thématique" />
      <input type="text" placeholder="Tags (séparés par des virgules)" />

      <h3>Accès</h3>
      <input type="url" placeholder="URL de la ressource" />
      <input type="text" placeholder="Durée estimée" />

      <div class="form-actions">
        <button type="button" class="secondary">Annuler</button>
        <button type="submit" class="primary">Enregistrer</button>
      </div>
    </form>
  </main>

  <AppFooter />
</div>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
</script>