<template>
  <div class="flex h-full overflow-hidden">
    <Sidebar />
    <div class="flex-1 flex flex-column overflow-hidden" style="min-height: 0;">
      <Header class="flex-shrink-0" />
      <div class="flex-1 overflow-y-auto overflow-x-hidden bg-gray-100">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Header from './components/Header.vue'
</script>
