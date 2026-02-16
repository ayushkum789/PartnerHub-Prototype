<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold m-0 text-900">Dashboard</h1>
          
        </div>
        
      </div>
      
      <!-- Partner Score Card Section -->
      <Card class="mb-4 bg-white shadow-2 border-round-xl">
        <template #header>
          <div class="flex justify-content-between align-items-center p-3">
            <h2 class="text-xl font-semibold m-0 text-900">Partner Score Card</h2>
            <Button icon="pi pi-ellipsis-h" text rounded class="text-600" />
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="metric in metrics" :key="metric.title" class="col-12 md:col-6 lg:col-4 xl:col">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 bg-white shadow-1 border-round-lg border-left-3" :class="`border-${getMetricBorderClass(metric.color)}`">
                <template #content>
                  <div class="flex gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      :style="{ 
                        backgroundColor: metric.color + '20', 
                        color: metric.color,
                        width: '3.5rem',
                        height: '3.5rem',
                        flexShrink: 0
                      }"
                    >
                      <i :class="`pi ${metric.icon} text-2xl`"></i>
                    </div>
                    <div class="flex-1">
                      <div class="text-sm mb-2 font-medium text-600 flex align-items-center h-2rem">{{ metric.title }}</div>
                      <div class="text-3xl font-bold mb-1 text-900">{{ metric.value }}</div>
                      <div class="flex align-items-center gap-2">
                        
                      </div>
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- General Notifications Section -->
      <Card class="mb-4 bg-white shadow-2 border-round-xl">
        <template #header>
          <div class="flex justify-content-between align-items-center p-3">
            <h2 class="text-xl font-semibold m-0 text-900">General Notifications</h2>
            <a href="#" class="font-semibold no-underline flex align-items-center gap-2 text-primary">
              View All <i class="pi pi-chevron-right text-xs"></i>
            </a>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="notification in notifications" :key="notification.id" class="col-12 md:col-6">
              <Card 
                class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200"
                :class="getNotificationGradientClass(notification.type)"
              >
                <template #content>
                  <div class="flex gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round bg-white-alpha-40 w-2rem h-2rem flex-shrink-0"
                    >
                      <i :class="[`pi ${getNotificationIcon(notification.type)} text-xl`, getNotificationIconClass(notification.type)]"></i>
                    </div>
                    <div class="flex-1">
                      <h4 class="text-base font-semibold mb-2" :class="getNotificationTitleClass(notification.type)">
                        {{ notification.title }}
                      </h4>
                      <div v-if="notification.type === 'contract'" class="flex flex-column gap-2">
                        <div class="flex align-items-center gap-2">
                          <i class="pi pi-calendar text-xs" :class="getNotificationDescClass(notification.type)"></i>
                          <span class="text-sm" :class="getNotificationDescClass(notification.type)">
                            Last Updated: {{ notification.lastUpdated }}
                          </span>
                        </div>
                        <div class="grid">
                          <div class="col-6">
                            <div class="text-xs opacity-80" :class="getNotificationDescClass(notification.type)">Partner Type</div>
                            <div class="text-sm font-semibold" :class="getNotificationDescClass(notification.type)">{{ notification.partnerType }}</div>
                          </div>
                          <div class="col-6">
                            <div class="text-xs opacity-80" :class="getNotificationDescClass(notification.type)">Billing Model</div>
                            <div class="text-sm font-semibold" :class="getNotificationDescClass(notification.type)">{{ notification.billingModel }}</div>
                          </div>
                        </div>
                      </div>
                      <div v-else-if="notification.type === 'maintenance'" class="flex flex-column gap-2">
                        <div v-if="notification.alerts && notification.alerts.length > 0" class="flex flex-column gap-2">
                          <div v-for="alert in notification.alerts" :key="alert.id" class="flex align-items-start gap-2 p-2 border-round bg-white-alpha-30"> 
                            <i :class="[`pi ${alert.icon} text-base`, getNotificationDescClass(notification.type), 'mt-1']"></i>
                            <span class="text-sm line-height-3" :class="getNotificationDescClass(notification.type)">
                              {{ alert.message }}
                            </span>
                          </div>
                        </div>
                        <div v-else class="flex align-items-center gap-2">
                          <i class="pi pi-check-circle text-lg text-green-600"></i>
                          <span class="text-sm font-semibold" :class="getNotificationDescClass(notification.type)">
                            No scheduled maintenance or technical updates
                          </span>
                        </div>
                      </div>
                      <p v-else class="text-sm m-0" :class="getNotificationDescClass(notification.type)">
                        {{ notification.description }}
                      </p>
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- New Merchant Section -->
      <Card class="bg-gradient-info">
        <template #content>
          <div class="flex justify-content-between align-items-center">
            <div class="flex-1">
              <h2 class="text-xl font-semibold text-900 mb-3">New Merchant </h2>
              <Button label="Start Merchant Onboarding" icon="pi pi-file-plus" />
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
  { title: 'TOTAL MERCHANTS', value: '20', icon: 'pi-users', color: '#0D6EFD' },
  { title: 'MONTHLY TRANSACTIONS', value: '30', icon: 'pi-shopping-cart', color: '#28A745' },
  { title: 'MONTHLY VOLUME', value: '$100,000', icon: 'pi-dollar', color: '#5BC0DE' },
  { title: 'APPLICATION APPROVAL RATES', value: '100%', icon: 'pi-check-circle', color: '#FFC107' },
  { title: 'MERCHANTS IN FIRST TRANSACTION', value: '40', icon: 'pi-star', color: '#DC3545' }
])

const notifications = ref([
  {
    id: 1,
    title: 'Contract Overview',
    description: 'Contract was updated 20 hours ago',
    type: 'contract',
    lastUpdated: 'January 24, 2026',
    partnerType: 'ISO',
    billingModel: 'Revenue Share',
    recentUpdates: '3 contracts updated in last 30 days'
  },
  {
    id: 2,
    title: 'Maintenance',
    description: 'Maintenance is scheduled on [Date]',
    type: 'maintenance',
    status: 'scheduled',
    alerts: [
      { id: 2, message: 'System Downtime scheduled for Feb 15, 2026, 2:00 AM - 4:00 AM EST', severity: 'info', icon: 'pi-clock' }
    ]
  }
])

const getNotificationIcon = (type) => {
  return type === 'contract' ? 'pi-file-edit' :
         type === 'maintenance' ? 'pi-wrench' : 'pi-star'
}

const getMetricBorderClass = (color) => {
  const colorMap = {
    '#0D6EFD': 'blue-600',
    '#28A745': 'green-600',
    '#5BC0DE': 'cyan-500',
    '#FFC107': 'yellow-600',
    '#DC3545': 'red-600'
  }
  return colorMap[color] || 'blue-600'
}

const getNotificationGradientClass = (type) => {
  return type === 'contract' ? 'bg-gradient-contract' :
         type === 'maintenance' ? 'bg-gradient-maintenance' : 'bg-gradient-warning'
}

const getNotificationIconClass = (type) => {
  return type === 'contract' ? 'text-cyan-900' :
         type === 'maintenance' ? 'text-blue-900' : 'text-yellow-900'
}

const getNotificationTitleClass = (type) => {
  return type === 'contract' ? 'text-cyan-900' :
         type === 'maintenance' ? 'text-blue-900' : 'text-yellow-900'
}

const getNotificationDescClass = (type) => {
  return type === 'contract' ? 'text-cyan-900' :
         type === 'maintenance' ? 'text-blue-900' : 'text-yellow-900'
}

const getNotificationColor = (type) => {
  return type === 'contract' ? '#0C5460' :
         type === 'maintenance' ? '#004085' : '#856404'
}

const getNotificationTitleColor = (type) => {
  return type === 'contract' ? '#0C5460' :
         type === 'maintenance' ? '#004085' : '#856404'
}

const getNotificationDescColor = (type) => {
  return type === 'contract' ? '#0C5460' :
         type === 'maintenance' ? '#004085' : '#856404'
}
</script>

<style scoped>
.bg-gradient-info {
  background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%);
}

.bg-gradient-contract {
  background: linear-gradient(135deg, #D1ECF1 0%, #BEE5EB 100%);
}

.bg-gradient-maintenance {
  background: linear-gradient(135deg, #CCE5FF 0%, #B6D4FE 100%);
}

.bg-white-alpha-30 {
  background-color: rgba(255, 255, 255, 0.3);
}

.bg-white-alpha-40 {
  background-color: rgba(255, 255, 255, 0.4);
}
</style>
