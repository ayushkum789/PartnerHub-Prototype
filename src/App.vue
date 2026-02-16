<template>
  <div class="flex" style="height: 100vh; overflow: hidden;">
    <Sidebar />
    <div class="flex-1 flex flex-column surface-ground">
      <Header />
      <div class="flex-1" style="overflow-y: auto;">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
</script>
