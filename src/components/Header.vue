<template>
  <header class="bg-gray-100 flex align-items-center" style="height: 4.375rem;">
    <div class="flex justify-content-end align-items-center px-4 pt-4 w-full">
     
      
      <!-- Right Side - Actions & Profile -->
      <div class="flex align-items-center gap-3">
       
        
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
