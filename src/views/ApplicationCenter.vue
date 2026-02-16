<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold m-0 text-900">Application Center</h1>
          
        </div>
        
      </div>

      <!-- Quick Stats -->
      <div class="grid mb-4">
        <div class="col-12 sm:col-6 lg:col-3">
          <Card class="bg-white shadow-1 border-round-lg cursor-pointer hover:shadow-4 transition-all transition-duration-200">
            <template #content>
              <div class="flex align-items-center gap-3">
                <div class="flex align-items-center justify-content-center border-round w-3rem h-3rem bg-blue-50 text-blue-600">
                  <i class="pi pi-file text-2xl"></i>
                </div>
                <div>
                  <div class="text-sm font-medium text-900">Total Applications</div>
                  <div class="text-2xl font-bold text-900">{{ applications.length }}</div>
                </div>
              </div>
            </template>
          </Card>
        </div>
        <div class="col-12 sm:col-6 lg:col-3">
          <Card class="bg-white shadow-1 border-round-lg cursor-pointer hover:shadow-4 transition-all transition-duration-200">
            <template #content>
              <div class="flex align-items-center gap-3">
                <div class="flex align-items-center justify-content-center border-round w-3rem h-3rem bg-yellow-50 text-yellow-600">
                  <i class="pi pi-exclamation-triangle text-2xl"></i>
                </div>
                <div>
                  <div class="text-sm font-medium text-900">Need Attention</div>
                  <div class="text-2xl font-bold text-900">2</div>
                </div>
              </div>
            </template>
          </Card>
        </div>
        <div class="col-12 sm:col-6 lg:col-3">
          <Card class="bg-white shadow-1 border-round-lg cursor-pointer hover:shadow-4 transition-all transition-duration-200">
            <template #content>
              <div class="flex align-items-center gap-3">
                <div class="flex align-items-center justify-content-center border-round w-3rem h-3rem bg-green-50 text-green-600">
                  <i class="pi pi-check-circle text-2xl"></i>
                </div>
                <div>
                  <div class="text-sm font-medium text-900">Approved</div>
                  <div class="text-2xl font-bold text-900">3</div>
                </div>
              </div>
            </template>
          </Card>
        </div>
        <div class="col-12 sm:col-6 lg:col-3">
          <Card class="bg-white shadow-1 border-round-lg cursor-pointer hover:shadow-4 transition-all transition-duration-200">
            <template #content>
              <div class="flex align-items-center gap-3">
                <div class="flex align-items-center justify-content-center border-round w-3rem h-3rem bg-blue-50 text-blue-600">
                  <i class="pi pi-clock text-2xl"></i>
                </div>
                <div>
                  <div class="text-sm font-medium text-900">In Review</div>
                  <div class="text-2xl font-bold text-900">2</div>
                </div>
              </div>
            </template>
          </Card>
        </div>
      </div>

      <!-- Application Tracking Section -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Application Tracking</h2>
            
          </div>
        </template>
        <template #content>
          <div class="flex flex-column gap-4" style="margin-top: -2rem;">
            <!-- Application Status List -->
            <Card class="shadow-2">
              <template #header>
                <div class="flex justify-content-between align-items-center p-3">
                  <div>
                    <h3 class="text-lg font-semibold text-900 m-0">Application Status List</h3>
                    
                  </div>
                  
                </div>
              </template>
              <template #content>
                <div style="margin-top: -2rem;">
                  <DataTable :value="applications" stripedRows responsiveLayout="scroll" class="p-datatable-sm">
                    <Column field="id" header="Application ID" :sortable="true">
                      <template #body="slotProps">
                        <span class="font-semibold text-900">{{ slotProps.data.id }}</span>
                      </template>
                    </Column>
                    <Column field="merchantName" header="Merchant Name" :sortable="true">
                      <template #body="slotProps">
                        <div class="flex flex-column gap-1">
                          <span class="font-semibold text-900">{{ slotProps.data.merchantName }}</span>
                          <span class="text-xs text-600">{{ slotProps.data.partnerName }}</span>
                        </div>
                      </template>
                    </Column>
                    <Column field="products" header="Products">
                      <template #body="slotProps">
                        <div class="flex gap-1 flex-wrap">
                          <Tag v-for="product in slotProps.data.products" :key="product" :value="product" size="small" />
                        </div>
                      </template>
                    </Column>
                    <Column field="status" header="Status" :sortable="true">
                      <template #body="slotProps">
                        <Tag 
                          :value="slotProps.data.status" 
                          :severity="getStatusSeverity(slotProps.data.status)"
                        />
                      </template>
                    </Column>
                    <Column field="submittedDate" header="Submitted" :sortable="true">
                      <template #body="slotProps">
                        <span class="text-sm">{{ slotProps.data.submittedDate }}</span>
                      </template>
                    </Column>
                    <Column field="lastUpdated" header="Last Updated" :sortable="true">
                      <template #body="slotProps">
                        <span class="text-sm">{{ slotProps.data.lastUpdated }}</span>
                      </template>
                    </Column>
                    <Column field="riskTier" header="Risk">
                      <template #body="slotProps">
                        <Tag :value="`${slotProps.data.riskTier}`" severity="info" size="small" />
                      </template>
                    </Column>
                    <Column field="salesforceStage" header="Stage">
                      <template #body="slotProps">
                        <Tag :value="slotProps.data.salesforceStage" size="small" />
                      </template>
                    </Column>
                  </DataTable>
                </div>
              </template>
            </Card>

            <!-- Application Needing Attention -->
            <Card>
              <template #header>
                <div class="p-3">
                  <h3 class="text-lg font-semibold text-900 m-0">Application Needing Attention</h3>
                  
                </div>
              </template>
              <template #content>
                <Card 
                  class="cursor-pointer hover:shadow-3 transition-all transition-duration-200 bg-gradient-warning" style="margin-top: -2rem;"
                >
                  <template #content>
                    <div @click="toggleAttentionList" class="flex align-items-center gap-3" style="margin-top: -2rem;">
                      <div 
                        class="flex align-items-center justify-content-center border-round w-3rem h-3rem flex-shrink-0 bg-yellow-50 text-yellow-600"
                      >
                        <i class="pi pi-exclamation-triangle text-2xl"></i>
                      </div>
                      <div class="flex-1">
                        <h4 class="text-xl font-bold text-900 mb-1">2 Applications Needing Attention</h4>
                        <p class="text-sm text-600 m-0">Click to view filtered list</p>
                      </div>
                      <i :class="showAttentionList ? 'pi pi-chevron-up' : 'pi pi-chevron-down'" class="text-2xl text-600"></i>
                    </div>

                    <div v-if="showAttentionList" class="mt-4 pt-3 border-top-1 surface-border" >
                      <h4 class="text-base font-semibold text-900 mb-3">Filtered List Sample:</h4>
                      <div class="flex flex-column gap-2">
                        <div 
                          v-for="alert in attentionAlerts" 
                          :key="alert.id" 
                          class="flex justify-content-between align-items-center p-3 border-round bg-white shadow-1 hover:shadow-3 transition-all transition-duration-200 cursor-pointer"
                        >
                          <div class="flex align-items-center gap-3" style="margin-top: -1.5rem;">
                            <div 
                              class="flex align-items-center justify-content-center border-round w-2rem h-2rem flex-shrink-0 bg-yellow-50 text-yellow-600"
                            >
                              <i :class="`pi ${alert.icon} text-lg`"></i>
                            </div>
                            <div>
                              <h5 class="font-semibold text-900 mb-1">{{ alert.appId }} – {{ alert.merchantName }}</h5>
                              <p class="text-sm text-600 m-0">{{ alert.issue }}</p>
                            </div>
                          </div>
                          <Button label="Review" size="small" outlined />
                        </div>
                      </div>
                    </div>
                  </template>
                </Card>
              </template>
            </Card>

            <!-- Submit a Paper App -->
            <Card class="bg-gradient-info">
              <template #header>
                <div class="p-3">
                  <h3 class="text-lg font-semibold text-900 m-0">Submit a Paper App</h3>
                </div>
              </template>
              <template #content>
                <div class="flex justify-content-between align-items-center"style="margin-top: -2rem;">
                  <div class="flex-1">
                    
                    <div class="flex gap-2">
                      <Button label="Submit Paper App" icon="pi pi-external-link" />
                      <Button label="Upload Scanned Documents" icon="pi pi-upload" outlined />
                    </div>
                  </div>
                  <div class="hidden lg:block">
                    <i class="pi pi-file-import text-9xl text-blue-600 opacity-10"></i>
                  </div>
                </div>
              </template>
            </Card>
          </div>
        </template>
      </Card>

      <!-- Underwriting Section -->
      <Card class="shadow-2 bg-gradient-warning">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Underwriting</h2>
            
          </div>
        </template>
        <template #content>
          <!-- Submit Required Docs -->
          <Card class="bg-white" style="margin-top: -2rem;">
            <template #header>
              <div class="p-3">
                <h3 class="text-lg font-semibold text-900 m-0">Submit Required Docs</h3>
              </div>
            </template>
            <template #content>
              <div class="flex justify-content-between align-items-center" style="margin-top: -3rem;">
                <div class="flex-1">
                 
                  
                  <div class="flex flex-column gap-3 max-w-30rem">
                    
                    
                    <div class="flex flex-column gap-2">
                     
                      <div class="p-4 border-2 border-dashed surface-border border-round text-center cursor-pointer hover:surface-hover">
                        <i class="pi pi-cloud-upload text-4xl text-primary mb-2"></i>
                        <p class="text-sm text-600 m-0">Click to upload or drag and drop</p>
                        <p class="text-xs text-500 m-0 mt-1">PDF, DOC, DOCX, JPG, PNG (Max 10MB)</p>
                      </div>
                    </div>

                    <Button label="Submit Documents" icon="pi pi-check" class="w-full" />
                  </div>
                </div>
                <div class="hidden lg:block">
                  <i class="pi pi-upload text-9xl text-yellow-600 opacity-20"></i>
                </div>
              </div>
            </template>
          </Card>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const showAttentionList = ref(false)

const toggleAttentionList = () => {
  showAttentionList.value = !showAttentionList.value
}

const applications = ref([
  {
    id: 'APP-10452',
    merchantName: 'ABC Retail LLC',
    partnerName: 'Partner Code: P-1234',
    products: ['ACH', 'RDC'],
    status: 'In Review',
    submittedDate: '12 Jan 2026',
    lastUpdated: '14 Jan 2026',
    riskTier: 'Medium',
    salesforceStage: 'Underwriting'
  },
  {
    id: 'APP-10447',
    merchantName: 'Sunrise Hospitality',
    partnerName: 'Partner Code: P-5678',
    products: ['ACH'],
    status: 'Needs Information',
    submittedDate: '10 Jan 2026',
    lastUpdated: '13 Jan 2026',
    riskTier: 'Low',
    salesforceStage: 'Documentation'
  },
  {
    id: 'APP-10433',
    merchantName: 'TravelNest Solutions',
    partnerName: 'Partner Code: P-9012',
    products: ['ACH', 'RCC'],
    status: 'Needs Information',
    submittedDate: '08 Jan 2026',
    lastUpdated: '12 Jan 2026',
    riskTier: 'Medium',
    salesforceStage: 'Compliance Review'
  },
  {
    id: 'APP-10420',
    merchantName: 'Tech Solutions Inc',
    partnerName: 'Partner Code: P-3456',
    products: ['RDC'],
    status: 'Approved',
    submittedDate: '05 Jan 2026',
    lastUpdated: '11 Jan 2026',
    riskTier: 'Low',
    salesforceStage: 'Live'
  },
  {
    id: 'APP-10411',
    merchantName: 'Global Trade Corp',
    partnerName: 'Partner Code: P-7890',
    products: ['ACH', 'RDC', 'RCC'],
    status: 'Pending',
    submittedDate: '03 Jan 2026',
    lastUpdated: '10 Jan 2026',
    riskTier: 'High',
    salesforceStage: 'Initial Review'
  }
])

const attentionAlerts = ref([
  {
    id: 1,
    appId: 'APP-10447',
    merchantName: 'Sunrise Hospitality',
    issue: 'Needs Information',
    icon: 'pi-building',
    color: '#DC3545'
  },
  {
    id: 2,
    appId: 'APP-10433',
    merchantName: 'TravelNest Solutions',
    issue: 'Needs Information',
    icon: 'pi-file-excel',
    color: '#DC3545'
  }
])

const applicationOptions = ref([
  { label: 'APP-10452 - ABC Retail LLC', value: 'APP-10452' },
  { label: 'APP-10447 - Sunrise Hospitality', value: 'APP-10447' },
  { label: 'APP-10433 - TravelNest Solutions', value: 'APP-10433' },
  { label: 'APP-10420 - Tech Solutions Inc', value: 'APP-10420' },
  { label: 'APP-10411 - Global Trade Corp', value: 'APP-10411' }
])

const getStatusSeverity = (status) => {
  const severityMap = {
    'Approved': 'success',
    'Live': 'success',
    'Pending': 'warning',
    'In Review': 'info',
    'Needs Information': 'danger',
    'Declined': 'danger'
  }
  return severityMap[status] || 'info'
}

const getStatusBorderClass = (status) => {
  const classMap = {
    'Pending': 'yellow-600',
    'In Review': 'blue-600',
    'Approved': 'green-600',
    'Rejected': 'red-600',
    'Needs Information': 'red-600',
    'Documents Required': 'orange-600'
  }
  return classMap[status] || 'gray-600'
}

const getAlertIconClass = (color) => {
  const colorMap = {
    '#DC3545': 'text-red-600',
    '#FFC107': 'text-yellow-600',
    '#28A745': 'text-green-600',
    '#0D6EFD': 'text-blue-600'
  }
  return colorMap[color] || 'text-gray-600'
}

const getStatusColor = (status) => {
  const colors = {
    'Pending': '#FFC107',
    'In Review': '#0D6EFD',
    'Approved': '#28A745',
    'Rejected': '#DC3545',
    'Documents Required': '#FD7E14'
  }
  return colors[status] || '#6C757D'
}
</script>

<style scoped>
.bg-gradient-warning {
  background: linear-gradient(135deg, #FFF3CD 0%, #FFF0B3 100%);
}

.bg-gradient-info {
  background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%);
}

.opacity-10 {
  opacity: 0.1;
}

.opacity-20 {
  opacity: 0.2;
}

.max-w-30rem {
  max-width: 30rem;
}
</style>
