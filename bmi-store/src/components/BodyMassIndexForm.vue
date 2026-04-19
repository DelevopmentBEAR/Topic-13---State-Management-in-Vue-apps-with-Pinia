<!-- Copied over from Lab 12 -->
<script setup>
// Cleared everything out of the script section, and will be re-building it using Pinia for state management.
import { useBmiStore } from '../stores/bmiStore'
import { storeToRefs } from 'pinia'; // conver data in store to refs in a component

const emit = defineEmits(['calculate-and-display-bmi']) // define the event that this component will emit to the parent component (App.vue)
const bmiStore = useBmiStore(); // create instance of the store to use in this component
const { weight, height } = storeToRefs(bmiStore); // access just the data we need from the store

// Added this function to clear the form after the user clicks the "Clear" button. 
// It sets the weight and height values back to empty strings, which will clear the input fields in the form.
function clearForm() {
  weight.value = ' ';
  height.value = ' ';
}
// More common version below within profession settings:
// const clearForm = () => {
//   weight.value = '';
//   height.value = '';
// };

function statsEntered() {
  emit('calculate-and-display-bmi', height.value, weight.value) 
  // emits an event called "stats-entered" with the height and weight values as arguments. 
  // This allows the parent component (App.vue) to listen for this event and perform actions when it occurs.
}
</script> 

<template> 

<h2>Enter your Height and Weight</h2>

<label for="height">Height in meters:</label>
<input type="number" id="height" v-model="height" />

<label for="weight">Weight in kilograms:</label>
<input type="number" id="weight" v-model="weight" />

<button type="submit" v-on:click="statsEntered">Calculate BMI</button>
<button type="submit" v-on:click="clearForm">Clear</button>

</template>

<style scoped> 

</style>