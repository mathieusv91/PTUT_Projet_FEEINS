<template>
  <div class="quiz-page">
    <AppHeader />

    <main class="quiz-wrapper">
      <QuizStepCard
        v-if="step === 1"
        v-model="answers.objectif"
        :step="1"
        :total="4"
        title="Quel est votre objectif aujourd'hui ?"
        subtitle="Nous adapterons le contenu selon vos besoins actuels."
        :options="[
          'Consulter des ressources',
          'Réviser / Apprendre',
          'Créer / Publier du contenu',
        ]"
        @next="step++"
      />

      <QuizStepCard
        v-else-if="step === 2"
        v-model="answers.niveau"
        :step="2"
        :total="4"
        title="Quel est votre niveau ?"
        subtitle="Parfait ! Nous pouvons déjà affiner du contenu pour vous."
        :options="[
          'Débutant',
          'Intermédiaire',
          'Avancé',
          'Enseignant / Expert',
        ]"
        :showBack="true"
        @back="step--"
        @next="step++"
      />

      <QuizStepCard
        v-else-if="step === 3"
        v-model="answers.temps"
        :step="3"
        :total="4"
        title="Combien de temps avez-vous ?"
        subtitle="Nous filtrerons les contenus par durée."
        :options="['5 - 10 min', '15 - 30 min', '30 - 60 min', `Plus d\'1h`]"
        :showBack="true"
        @back="step--"
        @next="step++"
      />

      <QuizStepCard
        v-else-if="step === 4"
        v-model="answers.format"
        :step="4"
        :total="4"
        title="Préférence de format ?"
        subtitle="Comment préférez-vous apprendre ?"
        :options="[
          'Vidéos',
          'Quiz',
          'Modules interactifs',
          'Documents PDF',
          'Tous les formats',
        ]"
        :showBack="true"
        @back="step--"
        @next="step = 5"
      />

      <section v-else class="quiz-result">
        <h2>Profil complété !</h2>
        <p>Voici vos recommandations personnalisées.</p>

        <div class="resource-grid one-column">
          <ResourceCard
            titre="L'IA au service du diagnostic"
            description="Parcours recommandé pour votre profil."
            type="Recommandé"
            niveau="Expert"
            duree="50 min"
            :tags="['IA', 'Diagnostic']"
          />
          <ResourceCard
            titre="Les outils connectés en 2024"
            description="Module interactif + PDF"
            type="Recommandé"
            niveau="Intermédiaire"
            duree="45 min"
            :tags="['Objets connectés', 'e-santé']"
          />
        </div>

        <RouterLink to="/catalogue" class="primary access-link">
          Accéder à mon espace
        </RouterLink>
      </section>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import AppHeader from '../components/AppHeader.vue';
import QuizStepCard from '../components/QuizStepCard.vue';
import ResourceCard from '../components/ResourceCard.vue';

const step = ref(1);

const answers = reactive({
  objectif: '',
  niveau: '',
  temps: '',
  format: '',
});
</script>
