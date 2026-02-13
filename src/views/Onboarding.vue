<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold text-900 m-0">Onboarding</h1>
          <p class="text-600 mt-2 mb-0">Resources, training, and requirements for partner success</p>
        </div>
        <Button label="Contact Support" icon="pi pi-envelope" outlined />
      </div>

      <!-- Quick Actions Section -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Quick Actions</h2>
            <p class="text-sm text-600 m-0 mt-1">Access frequently used tools and resources</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="action in quickActions" :key="action.id" class="col-12 md:col-6 xl:col-3">
              <Card 
                class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:scale-105" 
                :style="{ background: action.color + '10', borderTop: '3px solid ' + action.color }"
              >
                <template #content>
                  <div class="flex align-items-start gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      :style="{ backgroundColor: action.color + '20', color: action.color, width: '3rem', height: '3rem', flexShrink: 0 }"
                    >
                      <i :class="`pi ${action.icon} text-2xl`"></i>
                    </div>
                    <div class="flex-1">
                      <div class="flex justify-content-between align-items-start mb-2" style="min-height: 2.5rem;">
                        <h4 class="text-base font-semibold text-900 m-0">{{ action.title }}</h4>
                        <Badge v-if="action.badge" :value="action.badge" :style="{ backgroundColor: action.color }" />
                      </div>
                      <p class="text-sm text-600 mb-2" style="height: 0.5rem; display: flex; align-items: center;">{{ action.description }}</p>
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
                <h2 class="text-xl font-semibold text-900 m-0">Prohibited & Restricted Products</h2>
                <p class="text-sm text-600 m-0 mt-1">Review compliance requirements before onboarding merchants</p>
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
                    :style="item.status === 'Conditional' ? { backgroundColor: '#FD7E14', color: 'white' } : {}"
                  />
                </div>
              </div>
            </template>
          </Card>
        </div>

        <!-- Document Requirements -->
        <div class="col-12 lg:col-6">
          <Card class="h-full shadow-2">
            <template #header>
              <div class="p-3">
                <h2 class="text-xl font-semibold text-900 m-0">Document Requirements</h2>
                <p class="text-sm text-600 m-0 mt-1">Required documents for merchant onboarding</p>
              </div>
            </template>
            <template #content>
              <div class="flex flex-column gap-2">
                <div 
                  v-for="doc in documents" 
                  :key="doc.id" 
                  class="flex align-items-center gap-3 p-3 border-round hover:surface-100 transition-colors transition-duration-150 cursor-pointer"
                >
                  <div class="flex align-items-center justify-content-center border-round" style="background-color: #FFEBEE; width: 2.5rem; height: 2.5rem; flex-shrink: 0;">
                    <i class="pi pi-file-pdf text-red-600 text-xl"></i>
                  </div>
                  <span class="text-900 font-medium">{{ doc.name }}</span>
                </div>
              </div>
            </template>
          </Card>
        </div>
      </div>

      <!-- Verticals List -->
      <Card class="mt-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Industries & Verticals</h2>
            <p class="text-sm text-600 m-0 mt-1">Supported merchant categories and industry sectors</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="vertical in verticals" :key="vertical.id" class="col-6 md:col-4 lg:col-3 xl:col-2">
              <div class="flex align-items-center gap-2 p-3 border-round hover:surface-100 cursor-pointer transition-colors transition-duration-150">
                <i :class="`pi ${vertical.icon} text-primary text-xl`"></i>
                <span class="text-900 text-sm font-medium">{{ vertical.name }}</span>
              </div>
            </div>
          </div>
        </template>
      </Card>

      <!-- Admin Resources -->
      <Card class="mt-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Admin Resources</h2>
            <p class="text-sm text-600 m-0 mt-1">Training materials and configuration tools for administrators</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <!-- Training Cards -->
            <div v-for="resource in adminResources.filter(r => r.type !== 'documents')" :key="resource.id" class="col-12 md:col-6">
              <Card class="h-full cursor-pointer hover:shadow-3 transition-all transition-duration-200 border-top-3 border-primary">
                <template #content>
                  <div class="flex align-items-start gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      style="background-color: rgba(13, 110, 253, 0.1); color: #0D6EFD; width: 3.5rem; height: 3.5rem; flex-shrink: 0;"
                    >
                      <i :class="`pi ${resource.icon} text-2xl`"></i>
                    </div>
                    <div class="flex-1">
                      <h4 class="text-base font-semibold text-900 mb-2">{{ resource.title }}</h4>
                      <p class="text-sm text-600 mb-3">{{ resource.subtitle }}</p>
                      <Button label="Access Training" icon="pi pi-arrow-right" size="small" outlined />
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- Documents Configured -->
            <div class="col-12">
              <Card style="background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%);" class="border-left-3 border-primary">
                <template #header>
                  <div class="flex justify-content-between align-items-center p-3">
                    <div class="flex align-items-center gap-2">
                      <i class="pi pi-file text-2xl text-primary"></i>
                      <h3 class="text-lg font-semibold text-900 m-0">Documents Configured</h3>
                    </div>
                    <Button label="Manage Documents" icon="pi pi-cog" size="small" outlined />
                  </div>
                </template>
                <template #content>
                  <div class="grid">
                    <div v-for="(doc, idx) in adminResources.find(r => r.type === 'documents').items" :key="idx" class="col-12 md:col-6 lg:col-3">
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

const quickActions = ref([
  { 
    id: 1, 
    title: 'Credential Requests', 
    description: '5 Pending Approval', 
    icon: 'pi-key', 
    color: '#DC3545', 
    badge: '5',
    actionLabel: 'View Requests',
    actionIcon: 'pi pi-arrow-right'
  },
  { 
    id: 2, 
    title: 'Partner Portal Onboarding Training', 
    description: 'v2.1 - Multiple training videos available', 
    icon: 'pi-video', 
    color: '#0D6EFD', 
    badge: null,
    actionLabel: 'Watch Videos',
    actionIcon: 'pi pi-play'
  },
  { 
    id: 3, 
    title: 'Submit New Merchant Application', 
    description: 'Start merchant onboarding process', 
    icon: 'pi-file-plus', 
    color: '#28A745', 
    badge: null,
    actionLabel: 'Start Application',
    actionIcon: 'pi pi-arrow-right'
  },
  { 
    id: 4, 
    title: 'Integration & Compliance Best Practices', 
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
  { id: 3, name: 'Alcohol Sales', status: 'Conditional' }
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

const adminResources = ref([
  {
    id: 1,
    title: 'Partner Reporting Dashboard Training',
    subtitle: 'Feb 2026 Edition',
    icon: 'pi-chart-bar',
    type: 'training'
  },
  {
    id: 2,
    title: 'Commission Reporting & Settlement Training Guide',
    subtitle: 'Complete guide to commission structure and payments',
    icon: 'pi-dollar',
    type: 'training'
  },
  {
    id: 3,
    title: 'Documents Configured',
    icon: 'pi-file',
    type: 'documents',
    items: [
      'Merchant Agreement Template',
      'Risk Assessment Form',
      'Compliance Declaration Form'
    ]
  }
])
</script>
