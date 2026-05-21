<template>
  <div id="app">
    <Navbar />
    <RouterView/>
    <Footer v-if="!['/login','/cadastro', '/sobre'].includes($route.path)" /> 
  </div>
</template>

<script >
import { RouterView } from 'vue-router';
import Footer from './components/Footer.vue';
import Navbar from './components/Navbar.vue'
export default{
  name:'App',
  components:{
    Footer,
    Navbar
  }
}
</script>

<style>
body {
  margin: 0;
  font-family: 'Georgia', serif;
}
</style>
