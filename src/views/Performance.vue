<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold m-0 text-900">Performance</h1>
          
        </div>
        
      </div>

      <!-- Reports Section -->
      <Card class="mb-4 bg-white shadow-2 border-round-xl">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold m-0 text-900">Reports</h2>
            
          </div>
        </template>
        <template #content>
          <div class="grid" style="margin-top: -2.5rem;">
            <!-- Application Velocity -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Application Velocity</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">48</span>
                        <span class="text-xs text-600">New applications submitted this month</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-blue-50"
                      >
                        <i class="pi pi-file text-xl text-blue-600"></i>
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

            <!-- Live Merchant Count -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Live Merchant Count</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">126</span>
                        <span class="text-xs text-600">Currently active merchants processing</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-green-50"
                      >
                        <i class="pi pi-users text-xl text-green-600"></i>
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

            <!-- Commission Forecast -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Commission Forecast</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">$42,500</span>
                        <span class="text-xs text-600">Projected earnings for current quarter</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-cyan-50"
                      >
                        <i class="pi pi-dollar text-xl text-cyan-600"></i>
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

            <!-- Dormant Merchants -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Dormant Merchants</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">18</span>
                        <span class="text-xs text-600">Inactive merchants requiring attention</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-yellow-50"
                      >
                        <i class="pi pi-pause text-xl text-yellow-600"></i>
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

            <!-- Dormancy Risk -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Dormancy Risk</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">12%</span>
                        <span class="text-xs text-600">Percentage at risk of going dormant</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-red-50"
                      >
                        <i class="pi pi-exclamation-triangle text-xl text-red-600"></i>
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

            <!-- Application Approval Rates -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Application Approval Rates</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">82%</span>
                        <span class="text-xs text-600">Success rate of applications in last 30 days</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-green-50"
                      >
                        <i class="pi pi-check-circle text-xl text-green-600"></i>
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

            <!-- Monthly Volumes -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Monthly Volumes</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">92,350</span>
                        <span class="text-xs text-600">Total transaction count for current month</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-blue-50"
                      >
                        <i class="pi pi-chart-line text-xl text-blue-600"></i>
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

            <!-- Monthly Transaction Volumes -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Monthly Transaction Volumes</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">$3.8M</span>
                        <span class="text-xs text-600">Dollar value processed this month</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-purple-50"
                      >
                        <i class="pi pi-wallet text-xl text-purple-600"></i>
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

            <!-- Agent Performance -->
            <div class="col-12 sm:col-6 md:col-4 lg:col-3">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:surface-hover" >
                <template #content>
                  <div class="flex flex-column gap-2">
                    <div class="flex justify-content-between align-items-start">
                      <div class="flex-1">
                        <div class="flex align-items-center gap-2 mb-2">
                          <span class="text-m font-medium text-900 font-semibold">Agent Performance</span>
                        </div>
                        <span class="text-3xl font-bold text-900 block mb-2">8.7/10</span>
                        <span class="text-xs text-600">Your performance is above average</span>
                      </div>
                      <div 
                        class="border-round p-2 bg-green-50"
                      >
                        <i class="pi pi-star text-xl text-green-600"></i>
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
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
</script>

