import { createApp } from 'vue'
// I've imported pinia and the createApp function from Vue. I'll use these to set up my Vue app and the Pinia store.
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'

// This is the main entry point of the Vue application. It creates the Vue app, sets up Pinia for state management, and mounts the app to the DOM.
const app = createApp(App)
// I've created the Vue app using the App component, and then I create a Pinia instance and use it in the app. Finally, I mount the app to the DOM element with the id 'app'.
const pinia = createPinia()
// The line 'app.use(pinia)' tells the Vue app to use the Pinia store, which allows us to manage state across the app using Pinia's features.
app.use(pinia)
// The line 'app.mount('#app')' mounts the Vue app to the DOM element with the id 'app', which is where our app will be rendered in the browser.
app.mount('#app')
