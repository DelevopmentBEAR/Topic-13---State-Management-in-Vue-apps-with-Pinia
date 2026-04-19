<!-- Copied over from Lab 12 -->
<script setup>
import BodyMassIndexForm from './components/BodyMassIndexForm.vue'

// Erased the data from the last lab, and will be re-building it using Pinia for state management. 
// I also imported the BodyMassIndexForm component, which will be used in the template section of this App.vue file.

import { ref } from 'vue'

import { useBmiStore } from './stores/bmiStore'
import { storeToRefs } from 'pinia';

const bmiStore = useBmiStore();

const { calculateBmi } = storeToRefs(bmiStore);

// Added this ref to store the BMI value that will be displayed to the user.
const displayBmi = ref(0);

// Added this function to calculate the BMI and store it in the displayBmi ref.
const displayBmiToUser = () => {
  displayBmi.value = calculateBmi.value;
}

</script>

<template>
  <h1>Body Mass Index Calculator</h1>

  <!-- Changed the event listener to match the one defined in BodyMassIndexForm.vue -->
  <BodyMassIndexForm v-on:calculate-and-display-bmi="displayBmiToUser" />

<h3>Results</h3>
  <!-- Changed the condition to check the displayBmi ref -->
  <p v-if="displayBmi">Your BMI is: {{ displayBmi.toFixed(2) }}</p>
  <p v-else>Please enter data into the form.</p>

  <!-- App.vues knows about BodyMassIndexForm -->
  <!-- BodyMassIndexForm does NOT know about App.vue -->
  <!-- That's by design, so we can re-use components -->
</template>
