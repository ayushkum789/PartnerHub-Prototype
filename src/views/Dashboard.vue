<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold text-900 m-0">Dashboard</h1>
          <p class="text-600 mt-2 mb-0">Welcome back! Here's your performance overview</p>
        </div>
        <div class="flex gap-2">
          <Button label="Export Report" icon="pi pi-download" outlined size="small" />
          <Button label="Refresh" icon="pi pi-refresh" size="small" />
        </div>
      </div>
      
      <!-- Partner Score Card Section -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="flex justify-content-between align-items-center p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Partner Score Card</h2>
            <Button icon="pi pi-ellipsis-h" text rounded />
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="metric in metrics" :key="metric.title" class="col-12 md:col-6 lg:col-4 xl:col">
              <Card class="h-full hover:shadow-3 transition-all transition-duration-200" style="border-left: 4px solid" :style="{ borderLeftColor: metric.color }">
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
                      <div class="text-sm text-600 mb-2 font-medium" style="height: 2.5rem; display: flex; align-items: center;">{{ metric.title }}</div>
                      <div class="text-3xl font-bold text-900 mb-1">{{ metric.value }}</div>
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
      <Card class="mb-4">
        <template #header>
          <div class="flex justify-content-between align-items-center p-3">
            <h2 class="text-xl font-semibold text-900 m-0">General Notifications</h2>
            <a href="#" class="text-primary font-semibold no-underline flex align-items-center gap-2">
              View All <i class="pi pi-chevron-right text-xs"></i>
            </a>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="notification in notifications" :key="notification.id" class="col-12 md:col-6">
              <Card 
                class="h-full"
                :style="{ 
                  background: notification.type === 'contract' ? 'linear-gradient(135deg, #D1ECF1 0%, #BEE5EB 100%)' :
                             notification.type === 'maintenance' ? 'linear-gradient(135deg, #CCE5FF 0%, #B6D4FE 100%)' :
                             'linear-gradient(135deg, #FFF3CD 0%, #FFF0B3 100%)'
                }"
              >
                <template #content>
                  <div class="flex gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      :style="{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.4)',
                        width: '2.5rem',
                        height: '2.5rem',
                        flexShrink: 0
                      }"
                    >
                      <i :class="`pi ${getNotificationIcon(notification.type)} text-xl`"
                         :style="{ color: getNotificationColor(notification.type) }"></i>
                    </div>
                    <div class="flex-1">
                      <h4 class="text-base font-semibold mb-2" :style="{ color: getNotificationTitleColor(notification.type) }">
                        {{ notification.title }}
                      </h4>
                      <div v-if="notification.type === 'contract'" class="flex flex-column gap-2">
                        <div class="flex align-items-center gap-2">
                          <i class="pi pi-calendar text-xs" :style="{ color: getNotificationDescColor(notification.type) }"></i>
                          <span class="text-sm" :style="{ color: getNotificationDescColor(notification.type) }">
                            Last Updated: {{ notification.lastUpdated }}
                          </span>
                        </div>
                        <div class="grid">
                          <div class="col-6">
                            <div class="text-xs" :style="{ color: getNotificationDescColor(notification.type), opacity: 0.8 }">Partner Type</div>
                            <div class="text-sm font-semibold" :style="{ color: getNotificationDescColor(notification.type) }">{{ notification.partnerType }}</div>
                          </div>
                          <div class="col-6">
                            <div class="text-xs" :style="{ color: getNotificationDescColor(notification.type), opacity: 0.8 }">Billing Model</div>
                            <div class="text-sm font-semibold" :style="{ color: getNotificationDescColor(notification.type) }">{{ notification.billingModel }}</div>
                          </div>
                        </div>
                      </div>
                      <div v-else-if="notification.type === 'maintenance'" class="flex flex-column gap-2">
                        <div v-if="notification.alerts && notification.alerts.length > 0" class="flex flex-column gap-2">
                          <div v-for="alert in notification.alerts" :key="alert.id" class="flex align-items-start gap-2 p-2 border-round" 
                               :style="{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }">
                            <i :class="`pi ${alert.icon} text-base`" :style="{ color: getNotificationDescColor(notification.type), marginTop: '2px' }"></i>
                            <span class="text-sm" :style="{ color: getNotificationDescColor(notification.type), lineHeight: '1.5' }">
                              {{ alert.message }}
                            </span>
                          </div>
                        </div>
                        <div v-else class="flex align-items-center gap-2">
                          <i class="pi pi-check-circle text-lg" :style="{ color: '#28A745' }"></i>
                          <span class="text-sm font-semibold" :style="{ color: getNotificationDescColor(notification.type) }">
                            No scheduled maintenance or technical updates
                          </span>
                        </div>
                      </div>
                      <p v-else class="text-sm m-0" :style="{ color: getNotificationDescColor(notification.type) }">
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
      <Card style="background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%)">
        <template #content>
          <div class="flex justify-content-between align-items-center">
            <div class="flex-1">
              <h2 class="text-xl font-semibold text-900 mb-3">Submit New Merchant Application</h2>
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
