<template>
  <header class="bg-gray-100 flex align-items-center" style="height: 4.375rem;">
    <div class="flex justify-content-between align-items-center px-4 w-full">
      <!-- Left Side - Search -->
      <div class="flex align-items-center gap-3 flex-1">
        <div class="flex align-items-center gap-2 px-3 py-2 bg-white border-round-lg" style="width: 34.375rem;">
          <i class="pi pi-search text-500"></i>
          <InputText 
            placeholder="Search applications, merchants" 
            class="border-none shadow-none p-0 w-full bg-transparent"
          />
        </div>
      </div>
      
      <!-- Right Side - Actions & Profile -->
      <div class="flex align-items-center gap-3">
        <!-- Notification Bell with Badge -->
        <!-- <div class="relative">
          <Button 
            icon="pi pi-bell" 
            text 
            rounded 
            severity="secondary"
            v-tooltip.bottom="'Notifications'"
            class="p-button-text"
          />
          <Badge value="3" severity="danger" style="position: absolute; top: 4px; right: 4px; min-width: 1rem; height: 1rem; line-height: 1rem; font-size: 0.65rem;" />
        </div> -->
        
        <!-- Help Button -->
        <!-- <Button 
          icon="pi pi-question-circle" 
          text 
          rounded 
          severity="secondary"
          v-tooltip.bottom="'Help & Support'"
          class="p-button-text"
        />
         -->
        <!-- Settings Button -->
        <!-- <Button 
          icon="pi pi-cog" 
          text 
          rounded 
          severity="secondary"
          v-tooltip.bottom="'Settings'"
          class="p-button-text"
        /> -->
        
        <!-- Divider -->
        <!-- <Divider layout="vertical" class="mx-2" style="height: 2rem;" /> -->
        
        <!-- User Profile Section -->
        <div class="flex align-items-center gap-3">
          <div class="text-right">
            <div class="text-sm font-semibold text-900">John Doe</div>
            <div class="text-xs text-600">Partner ID: P12345</div>
          </div>
          <Avatar image="https://i.pravatar.cc/40?img=12" shape="circle" size="large" />
          <Button icon="pi pi-chevron-down" text rounded size="small" class="p-button-text" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import Badge from 'primevue/badge'
import Divider from 'primevue/divider'
</script>
