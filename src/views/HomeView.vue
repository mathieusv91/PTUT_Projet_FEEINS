<template>
<div>
  <AppHeader />
  <HeroSection />
  <RoleCards />
  <FeatureStrip />

  <section class="home-resources container">
    <div class="section-title">
      <div>
        <h2>Ressources à la une</h2>
        <p>Découvrez les derniers ajouts de la communauté enseignante.</p>
      </div>
      <RouterLink to="/catalogue">Voir tout le catalogue →</RouterLink>
    </div>

    <div class="resource-grid">
      <ResourceCard
        titre="Introduction à la Santé Numérique"
        description="Les concepts fondamentaux de la e-santé."
        type="Cours"
        niveau="Débutant"
        duree="15 min"
        :tags="['Base', 'Santé', 'Numérique']"
      />
      <ResourceCard
        titre="Quiz : Terminologie Médicale"
        description="Testez vos connaissances sur le vocabulaire médical."
        type="Quiz"
        niveau="Débutant"
        duree="10 questions"
        :tags="['Quiz', 'Médical', 'Terminologie']"
      />
      <ResourceCard
        titre="Module H5P : Anatomie Interactive"
        description="Explorez le corps humain avec un module interactif."
        type="H5P"
        niveau="Intermédiaire"
        duree="20 min"
        :tags="['Anatomie', 'H5P']"
      />
    </div>
  </section>

  <AppFooter />
</div>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import HeroSection from '../components/HeroSection.vue'
import RoleCards from '../components/RoleCards.vue'
import FeatureStrip from '../components/FeatureStrip.vue'
import ResourceCard from '../components/ResourceCard.vue'
</script>