<template>
  <aside class="overflow-hidden bg-gray-100" style="width: 15rem;">
    <div class="px-4 py-3 bg-gray-100">
      <div class="flex align-items-center gap-2">
        <img src="../assets/img/logo.png" alt="Payliance Logo" class="h-3rem" />
        <span class="text-xl font-semibold text-900">Payliance</span>
      </div>
    </div>
    <nav class="flex flex-column gap-1 p-3" role="navigation" aria-label="Main navigation">
      <router-link 
        v-slot="{ isActive }"
        to="/" 
        custom
      >
        <a 
          href="/" 
          @click.prevent="$router.push('/')"
          class="flex align-items-center gap-3 p-3 border-round no-underline transition-colors transition-duration-150 text-sm"
          :class="isActive ? 'surface-100 text-900 font-medium' : 'text-700 hover:surface-100'"
        >
          <i class="pi pi-th-large text-base w-1rem" :class="isActive ? 'text-primary' : ''"></i>
          <span>Dashboard</span>
        </a>
      </router-link>
      <router-link 
        v-slot="{ isActive }"
        to="/onboarding" 
        custom
      >
        <a 
          href="/onboarding" 
          @click.prevent="$router.push('/onboarding')"
          class="flex align-items-center gap-3 p-3 border-round no-underline transition-colors transition-duration-150 text-sm"
          :class="isActive ? 'surface-100 text-900 font-medium' : 'text-700 hover:surface-100'"
        >
          <i class="pi pi-user-plus text-base w-1rem" :class="isActive ? 'text-primary' : ''"></i>
          <span>Onboarding</span>
        </a>
      </router-link>
      <router-link 
        v-slot="{ isActive }"
        to="/sales-enablement" 
        custom
      >
        <a 
          href="/sales-enablement" 
          @click.prevent="$router.push('/sales-enablement')"
          class="flex align-items-center gap-3 p-3 border-round no-underline transition-colors transition-duration-150 text-sm"
          :class="isActive ? 'surface-100 text-900 font-medium' : 'text-700 hover:surface-100'"
        >
          <i class="pi pi-chart-line text-base w-1rem" :class="isActive ? 'text-primary' : ''"></i>
          <span>Sales Enablement</span>
        </a>
      </router-link>
      <router-link 
        v-slot="{ isActive }"
        to="/application-center" 
        custom
      >
        <a 
          href="/application-center" 
          @click.prevent="$router.push('/application-center')"
          class="flex align-items-center gap-3 p-3 border-round no-underline transition-colors transition-duration-150 text-sm"
          :class="isActive ? 'surface-100 text-900 font-medium' : 'text-700 hover:surface-100'"
        >
          <i class="pi pi-file text-base w-1rem" :class="isActive ? 'text-primary' : ''"></i>
          <span>Application Center</span>
        </a>
      </router-link>
      <router-link 
        v-slot="{ isActive }"
        to="/performance" 
        custom
      >
        <a 
          href="/performance" 
          @click.prevent="$router.push('/performance')"
          class="flex align-items-center gap-3 p-3 border-round no-underline transition-colors transition-duration-150 text-sm"
          :class="isActive ? 'surface-100 text-900 font-medium' : 'text-700 hover:surface-100'"
        >
          <i class="pi pi-chart-bar text-base w-1rem" :class="isActive ? 'text-primary' : ''"></i>
          <span>Performance</span>
        </a>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
</script>
