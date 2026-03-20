<template>
<div>
  <AppHeader />

  <main class="catalogue-page container">
    <FilterSidebar />

    <section class="catalogue-content">
      <div class="catalogue-toolbar">
        <h2>Catalogue (5)</h2>
        <div class="catalogue-actions">
          <input type="text" placeholder="Recherche..." />
          <select>
            <option>Préférence</option>
            <option>Plus récent</option>
            <option>Niveau</option>
          </select>
        </div>
      </div>

      <div class="resource-grid">
        <ResourceCard
          titre="Introduction à la Santé Numérique"
          description="Les concepts fondamentaux de la e-santé, les enjeux et les acteurs."
          type="Cours"
          niveau="Débutant"
          duree="15 min"
          :tags="['Base', 'Santé', 'Numérique']"
        />
        <ResourceCard
          titre="Quiz : Terminologie Médicale"
          description="Testez vos connaissances sur le vocabulaire médical de base."
          type="Quiz"
          niveau="Débutant"
          duree="10 min"
          :tags="['Quiz', 'Médical']"
        />
        <ResourceCard
          titre="Module H5P : Anatomie interactive"
          description="Explorez le corps humain avec un module interactif."
          type="H5P"
          niveau="Intermédiaire"
          duree="20 min"
          :tags="['Anatomie', 'H5P']"
        />
        <ResourceCard
          titre="Guide PDF : Réglementation des données de santé"
          description="Document complet sur le RGPD et les données de santé."
          type="PDF"
          niveau="Avancé"
          duree="45 min"
          :tags="['RGPD', 'PDF']"
        />
        <ResourceCard
          titre="Cas clinique : Télémédecine"
          description="Vidéo explicative d'un cas d'usage en télémédecine."
          type="Vidéo"
          niveau="Intermédiaire"
          duree="8 min"
          :tags="['Vidéo', 'Télémédecine']"
        />
      </div>
    </section>
  </main>

  <AppFooter />
</div>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import FilterSidebar from '../components/FilterSidebar.vue'
import ResourceCard from '../components/ResourceCard.vue'
</script>