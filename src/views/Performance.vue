<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold text-900 m-0">Performance</h1>
          <p class="text-600 mt-2 mb-0">Track your key performance indicators and agent health</p>
        </div>
        <div class="flex gap-2">
          <Button label="Export Data" icon="pi pi-download" outlined size="small" />
          <Dropdown 
            :options="[{label: 'Last 30 Days', value: '30'}, {label: 'Last 90 Days', value: '90'}, {label: 'Year to Date', value: 'ytd'}]" 
            optionLabel="label"
            placeholder="Last 30 Days"
            class="w-auto"
          />
        </div>
      </div>

      <!-- Performance Metrics -->
      <Card class="mb-4">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Key Performance Indicators</h2>
            <p class="text-sm text-600 m-0 mt-1">Click on any card to view detailed report</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="metric in metrics" :key="metric.id" class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" v-tooltip.top="'Click to view detailed report'">
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-xs text-600 font-semibold">{{ metric.title }}</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">{{ metric.value }}</span>
                        <span class="text-xs text-600">{{ metric.description }}</span>
                      </div>
                      <div 
                        class="border-round p-2"
                        :style="{ backgroundColor: metric.color + '20' }"
                      >
                        <i :class="`pi ${metric.icon} text-xl`" :style="{ color: metric.color }"></i>
                      </div>
                    </div>
                    <Divider class="my-2" />
                    <div class="flex align-items-center justify-content-between">
                      <span class="text-xs text-primary font-semibold">View Details</span>
                      <i class="pi pi-arrow-right text-xs text-primary"></i>
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- Agent Health Score -->
      <Card>
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Agent Performance</h2>
          </div>
        </template>
        <template #content>
              <div class="flex flex-column align-items-center text-center gap-3">
                <div class="relative" style="width: 200px; height: 200px;">
                  <svg viewBox="0 0 200 200" style="transform: rotate(-90deg);">
                    <!-- Background circle -->
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#e9ecef"
                      stroke-width="20"
                    />
                    <!-- Progress circle -->
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#28A745"
                      stroke-width="20"
                      stroke-dasharray="502.4"
                      :stroke-dashoffset="502.4 - (502.4 * 87) / 100"
                      stroke-linecap="round"
                    />
                  </svg>
                  <div class="absolute" style="top: 50%; left: 50%; transform: translate(-50%, -50%);">
                    <div class="text-5xl font-bold text-900">8.7</div>
                    <div class="text-sm text-600">out of 10</div>
                  </div>
                </div>
                <div>
                  <Tag value="Excellent" severity="success" class="font-semibold" />
                  <p class="text-sm text-600 mt-2">Your performance is above average</p>
                </div>
              </div>
            </template>
          </Card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const metrics = ref([
  { 
    id: 1, 
    title: 'Application Velocity', 
    value: '48', 
    description: 'Applications Received This Month',
    icon: 'pi-file', 
    color: '#0D6EFD' 
  },
  { 
    id: 2, 
    title: 'Live Merchant Count', 
    value: '126', 
    description: 'Active Merchants',
    icon: 'pi-users', 
    color: '#28A745' 
  },
  { 
    id: 3, 
    title: 'Commission Forecast', 
    value: '$42,500', 
    description: 'Estimated Commission (Quarterly Forecast)',
    icon: 'pi-dollar', 
    color: '#5BC0DE' 
  },
  { 
    id: 4, 
    title: 'Dormant Merchants', 
    value: '18', 
    description: 'Dormant Merchants',
    icon: 'pi-pause', 
    color: '#FFC107' 
  },
  { 
    id: 5, 
    title: 'Dormancy Risk', 
    value: '12%', 
    description: 'Merchants at Dormancy Risk',
    icon: 'pi-exclamation-triangle', 
    color: '#DC3545' 
  },
  { 
    id: 6, 
    title: 'Application Approval Rates', 
    value: '82%', 
    description: 'Approval Rate (Last 30 Days)',
    icon: 'pi-check-circle', 
    color: '#28A745' 
  },
  { 
    id: 7, 
    title: 'Monthly Volumes', 
    value: '92,350', 
    description: 'Transactions Generated (Current Month)',
    icon: 'pi-chart-line', 
    color: '#0D6EFD' 
  },
  { 
    id: 8, 
    title: 'Monthly Transaction Volumes', 
    value: '$3.8M', 
    description: 'Monthly Processing Volume',
    icon: 'pi-wallet', 
    color: '#6F42C1' 
  }
])
</script>
