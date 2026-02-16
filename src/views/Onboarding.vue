<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold m-0 text-900">Onboarding</h1>
          
        </div>
        
      </div>

      <!-- App Submission Section -->
      <Card class="mb-4 bg-white shadow-2 border-round-xl">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold m-0 text-900">App Submission</h2>
           
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="action in appSubmissionActions" :key="action.id" class="col-12 md:col-6 xl:col-3">
              <Card 
                class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 bg-white shadow-1 border-round-lg border-top-3" 
                :class="`border-${getActionBorderClass(action.color)}`"
              >
                <template #content>
                  <div class="flex align-items-start gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round w-3rem h-3rem flex-shrink-0"
                      :class="getActionIconClass(action.color)"
                    >
                      <i :class="`pi ${action.icon} text-2xl`"></i>
                    </div>
                    <div class="flex-1">
                      <div class="flex justify-content-between align-items-start mb-2 h-2rem">
                        <h4 class="text-base font-semibold text-900 m-0">{{ action.title }}</h4>
                        <Badge v-if="action.badge" :value="action.badge" :class="getActionBadgeClass(action.color)" />
                      </div>
                      <p class="text-sm text-600 mb-2">{{ action.description }}</p>
                      <Button 
                        :label="action.actionLabel" 
                        :icon="action.actionIcon" 
                        size="small" 
                        text 
                        class="p-0"
                      />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- Two Column Layout -->
      <div class="grid">
        <!-- Prohibited & Restricted List -->
        <div class="col-12 lg:col-6">
          <Card class="h-full shadow-2">
            <template #header>
              <div class="p-3">
                <h2 class="text-xl font-semibold text-900 m-0">Prohibited and Restricted List</h2>
                
              </div>
            </template>
            <template #content>
              <div class="flex flex-column gap-2">
                <div
                  v-for="item in prohibitedList"
                  :key="item.id"
                  class="flex justify-content-between align-items-center p-3 border-round hover:surface-100 transition-colors transition-duration-150"
                >
                  <div class="flex align-items-center gap-2">
                    <i class="pi pi-exclamation-circle" :class="item.status === 'Prohibited' ? 'text-red-500' : item.status === 'Conditional' ? 'text-orange-500' : 'text-yellow-500'"></i>
                    <span class="text-900 font-medium">{{ item.name }}</span>
                  </div>
                  <Tag 
                    :value="item.status" 
                    :severity="item.status === 'Prohibited' ? 'danger' : item.status === 'Conditional' ? 'warning' : 'warning'"

                  />
                </div>
              </div>
            </template>
          </Card>
        </div>

        <!-- Document Requirement List by Vertical -->
        <div class="col-12 lg:col-6">
          <Card class="h-full shadow-2">
            <template #header>
              <div class="p-3">
                <h2 class="text-xl font-semibold text-900 m-0">Document Requirement List by Vertical</h2>
                
              </div>
            </template>
            <template #content>
              <div class="flex flex-column gap-2">
                <div 
                  v-for="doc in documents" 
                  :key="doc.id" 
                  class="flex align-items-center gap-3 p-3 border-round hover:surface-100 transition-colors transition-duration-150 cursor-pointer"
                >
                  <div class="flex align-items-center justify-content-center border-round bg-red-50 flex-shrink-0 w-2rem h-2rem">
                    <i class="pi pi-file-pdf text-red-600 text-xl"></i>
                  </div>
                  <span class="text-900 font-medium">{{ doc.name }}</span>
                </div>
              </div>
            </template>
          </Card>
        </div>
      </div>

   

      <!-- Admin Section -->
      <Card class="mt-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Admin</h2>
           
          </div>
        </template>
        <template #content>
          <div class="grid">
            <!-- Reporting Training -->
            <div class="col-12 md:col-6">
              <Card class="h-full cursor-pointer hover:shadow-3 transition-all transition-duration-200 border-top-3 border-primary">
                <template #content>
                  <div class="flex align-items-start gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round flex-shrink-0 bg-blue-50 text-blue-600 w-3rem h-3rem"
                    >
                      <i class="pi pi-chart-bar text-2xl"></i>
                    </div>
                    <div class="flex-1">
                      <h4 class="text-base font-semibold text-900 mb-2">Reporting Training</h4>
                      <p class="text-sm text-600 mb-3">Partner Reporting Dashboard Training - Feb 2026 Edition</p>
                      <Button label="Access Training" icon="pi pi-arrow-right" size="small" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- Commission Reporting Training -->
            <div class="col-12 md:col-6">
              <Card class="h-full cursor-pointer hover:shadow-3 transition-all transition-duration-200 border-top-3 border-primary">
                <template #content>
                  <div class="flex align-items-start gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round flex-shrink-0 bg-blue-50 text-blue-600 w-3rem h-3rem"
                    >
                      <i class="pi pi-dollar text-2xl"></i>
                    </div>
                    <div class="flex-1">
                      <h4 class="text-base font-semibold text-900 mb-2">Commission Reporting Training</h4>
                      <p class="text-sm text-600 mb-3">Complete guide to commission structure and payments</p>
                      <Button label="Access Training" icon="pi pi-arrow-right" size="small" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- Process Documents -->
            <div class="col-12">
              <Card class="bg-gradient-info border-left-3 border-primary">
                <template #header>
                  <div class="flex justify-content-between align-items-center p-3">
                    <div class="flex align-items-center gap-2">
                      <i class="pi pi-file text-2xl text-primary"></i>
                      <h3 class="text-lg font-semibold text-900 m-0">Process Documents</h3>
                    </div>
                    
                  </div>
                </template>
                <template #content>
                  
                  <div class="grid">
                    <div v-for="(doc, idx) in processDocuments" :key="idx" class="col-12 md:col-6 lg:col-3">
                      <div class="flex align-items-center gap-2 p-3 border-round surface-hover cursor-pointer">
                        <i class="pi pi-file-pdf text-red-500 text-xl"></i>
                        <span class="text-900 text-sm">{{ doc }}</span>
                      </div>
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

// App Submission Actions
const appSubmissionActions = ref([
  { 
    id: 1, 
    title: 'Request Under Creds', 
    description: '5 Pending Approval', 
    icon: 'pi-key', 
    color: '#DC3545', 
    badge: '5',
    actionLabel: 'View Requests',
    actionIcon: 'pi pi-arrow-right'
  },
  { 
    id: 2, 
    title: 'Quick Link to Under', 
    description: 'Access Under.io Partner Portal', 
    icon: 'pi-external-link', 
    color: '#6610F2', 
    badge: null,
    actionLabel: 'Open Portal',
    actionIcon: 'pi pi-arrow-right'
  },
  { 
    id: 3, 
    title: 'Under Training Video', 
    description: 'v2.1 - Multiple training videos available', 
    icon: 'pi-video', 
    color: '#0D6EFD', 
    badge: null,
    actionLabel: 'Watch Videos',
    actionIcon: 'pi pi-play'
  },
  { 
    id: 4, 
    title: 'Application Submission Best Practices', 
    description: 'Download comprehensive guide', 
    icon: 'pi-book', 
    color: '#FFC107', 
    badge: null,
    actionLabel: 'Download Guide',
    actionIcon: 'pi pi-download'
  }
])

const prohibitedList = ref([
  { id: 1, name: 'CBD Products', status: 'Restricted' },
  { id: 2, name: 'Online Gambling', status: 'Prohibited' },
  { id: 3, name: 'Alcohol Sales', status: 'Prohibited' }
])

const documents = ref([
  { id: 1, name: 'Business Registration Certificate' },
  { id: 2, name: 'Government ID Proof' },
  { id: 3, name: 'Bank Verification Letter' },
  { id: 4, name: 'Tax Registration Certificate' }
])

const verticals = ref([
  { id: 1, name: 'Retail', icon: 'pi-shopping-cart' },
  { id: 2, name: 'Hospitality', icon: 'pi-home' },
  { id: 3, name: 'Healthcare', icon: 'pi-heart' },
  { id: 4, name: 'E-Commerce', icon: 'pi-globe' },
  { id: 5, name: 'Travel & Tourism', icon: 'pi-map' }
])

const processDocuments = ref([
  'Merchant Agreement Template',
  'Risk Assessment Form',
  'Compliance Declaration Form',
  'Limit Change Request Form',
  'Hold Change Request Form',
  'Account Modification Form'
])

const getActionBorderClass = (color) => {
  const colorMap = {
    '#0D6EFD': 'blue-600',
    '#28A745': 'green-600',
    '#5BC0DE': 'cyan-500',
    '#FFC107': 'yellow-600',
    '#DC3545': 'red-600',
    '#6F42C1': 'purple-600'
  }
  return colorMap[color] || 'blue-600'
}

const getActionBadgeClass = (color) => {
  const classMap = {
    '#0D6EFD': 'bg-blue-600',
    '#28A745': 'bg-green-600',
    '#5BC0DE': 'bg-cyan-500',
    '#FFC107': 'bg-yellow-600',
    '#DC3545': 'bg-red-600',
    '#6F42C1': 'bg-purple-600'
  }
  return classMap[color] || 'bg-blue-600'
}

const getActionIconClass = (color) => {
  const classMap = {
    '#0D6EFD': 'bg-blue-50 text-blue-600',
    '#28A745': 'bg-green-50 text-green-600',
    '#5BC0DE': 'bg-cyan-50 text-cyan-600',
    '#FFC107': 'bg-yellow-50 text-yellow-600',
    '#DC3545': 'bg-red-50 text-red-600',
    '#6F42C1': 'bg-purple-50 text-purple-600'
  }
  return classMap[color] || 'bg-blue-50 text-blue-600'
}
</script>

<style scoped>
.bg-gradient-info {
  background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%);
}
</style>
