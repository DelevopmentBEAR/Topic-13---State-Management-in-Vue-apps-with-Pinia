import { defineStore  } from "pinia";
import { ref, computed } from "vue";

// This file defines the Pinia store for the BMI calculator app. 
// It will hold the state of the app and any functions that manipulate that state.
export const useBmiStore = defineStore("bmiStore", () => {
        // TODO define things in the store
        // TODO think about what things will go in the store?
        // what data does this app store?
        // what data needs to be passed between components?

    // Here, I'm defining the state variables for weight and height using the ref function from Vue.
    const weight = ref(0);
    const height = ref(0);

    const calculateBmi = computed(() => {
        // BMI formula: weight (kg) / (height (m) * height (m))
        if (height.value === 0) {
            return null; // to avoid division by zero, we return null if height is zero. 
            // This can be handled in the UI to show an appropriate message.
        } else {    
        return weight.value / ((height.value) * (height.value));
    }
    });

    // The return statement at the end of the store function makes the state variables available to components that use this store.
    return {
        // refs (like variables)
        weight,
        height,
        // computed properties
        calculateBmi
    }
    
});