<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold text-900 m-0">Sales Enablement</h1>
          <p class="text-600 mt-2 mb-0">Tools, resources, and pricing calculator for your sales success</p>
        </div>
        <Button label="Request New Resource" icon="pi pi-plus" outlined size="small" />
      </div>

      <!-- ACH Performance Metrics -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Performance Overview</h2>
            <p class="text-sm text-600 m-0 mt-1">Your ACH processing performance metrics</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="metric in performanceMetrics" :key="metric.id" class="col-12 sm:col-6">
              <Card class="h-full" style="background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%);">
                <template #content>
                  <div class="flex align-items-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      :style="{ backgroundColor: metric.color + '20', color: metric.color, width: '3.5rem', height: '3.5rem', flexShrink: 0 }"
                    >
                      <i :class="`pi ${metric.icon} text-3xl`"></i>
                    </div>
                    <div class="flex-1">
                      <div class="text-sm text-600 mb-1">{{ metric.title }}</div>
                      <div class="text-3xl font-bold text-900">{{ metric.value }}</div>
                      <div class="text-xs text-600 mt-1">{{ metric.subtitle }}</div>
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- Resources Grid -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Sales Resources & Documents</h2>
            <p class="text-sm text-600 m-0 mt-1">Click any card to download or view resource</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <div v-for="resource in resources" :key="resource.id" class="col-12 sm:col-6 md:col-4">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:scale-105" v-tooltip.top="'Click to ' + resource.action.toLowerCase()">
                <template #content>
                  <div class="flex flex-column align-items-center text-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round-lg"
                      :style="{ backgroundColor: resource.color + '20', color: resource.color, width: '4rem', height: '4rem' }"
                    >
                      <i :class="`pi ${resource.icon} text-3xl`"></i>
                    </div>
                    <div>
                      <h4 class="text-lg font-semibold text-900 mb-2">{{ resource.title }}</h4>
                      <p class="text-sm text-600 m-0 mb-3">{{ resource.description }}</p>
                      <Button 
                        :label="resource.action" 
                        :icon="resource.actionIcon"
                        size="small" 
                        outlined 
                      />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- Pricing Tool -->
      <Card class="shadow-2" style="background: linear-gradient(135deg, #FFF9E6 0%, #FFF3CD 100%);">
        <template #header>
          <div class="p-3">
            <h2 class="text-2xl font-semibold text-900 m-0">Agent/ISO Pricing Calculator Tool</h2>
            <p class="text-sm text-600 m-0 mt-1">Interactive tool to calculate recommended pricing for merchants</p>
          </div>
        </template>
        <template #content>
          <div class="grid">
            <!-- Calculator Inputs -->
            <div class="col-12 lg:col-8">
              <div class="flex flex-column gap-4">
                <!-- Partner Type -->
                <div class="flex flex-column gap-2">
                  <label class="text-sm font-semibold text-900">Partner Type</label>
                  <Dropdown 
                    v-model="pricingCalculator.partnerType"
                    :options="partnerTypes" 
                    optionLabel="label" 
                    placeholder="Select Partner Type"
                    class="w-full"
                  />
                </div>

                <!-- Expected Volume Band -->
                <div class="flex flex-column gap-2">
                  <label class="text-sm font-semibold text-900">Expected Monthly Volume</label>
                  <Dropdown 
                    v-model="pricingCalculator.volumeBand"
                    :options="volumeBands" 
                    optionLabel="label" 
                    placeholder="Select Volume Band"
                    class="w-full"
                  />
                </div>

                <!-- Risk Profile -->
                <div class="flex flex-column gap-2">
                  <label class="text-sm font-semibold text-900">Risk Profile</label>
                  <Dropdown 
                    v-model="pricingCalculator.riskProfile"
                    :options="riskProfiles" 
                    optionLabel="label" 
                    placeholder="Select Risk Profile"
                    class="w-full"
                  />
                </div>

                <!-- Product Mix -->
                <div class="flex flex-column gap-2">
                  <label class="text-sm font-semibold text-900">Product Mix</label>
                  <Dropdown 
                    v-model="pricingCalculator.productMix"
                    :options="productMixes" 
                    optionLabel="label" 
                    placeholder="Select Product Mix"
                    class="w-full"
                  />
                </div>

                <Button 
                  label="Calculate Pricing" 
                  icon="pi pi-calculator" 
                  @click="calculatePricing"
                  class="w-full"
                />
              </div>
            </div>

            <!-- Results -->
            <div class="col-12 lg:col-4">
              <Card class="h-full" style="background: white;">
                <template #header>
                  <div class="p-3 bg-primary">
                    <h3 class="text-lg font-semibold text-white m-0">Suggested Pricing</h3>
                  </div>
                </template>
                <template #content>
                  <div v-if="pricingResult" class="flex flex-column gap-3">
                    <div>
                      <div class="text-xs text-600 mb-1">ACH Processing Fee</div>
                      <div class="text-2xl font-bold text-primary">{{ pricingResult.percentage }}% + ${{ pricingResult.perTransaction }}</div>
                      <div class="text-xs text-500 mt-1">per transaction</div>
                    </div>
                    
                    <Divider />
                    
                    <div>
                      <div class="text-xs text-600 mb-2">Rate Card Details</div>
                      <div class="flex flex-column gap-1">
                        <div class="flex justify-content-between text-sm">
                          <span class="text-600">Monthly Fee:</span>
                          <span class="font-semibold text-900">${{ pricingResult.monthlyFee }}</span>
                        </div>
                        <div class="flex justify-content-between text-sm">
                          <span class="text-600">Setup Fee:</span>
                          <span class="font-semibold text-900">${{ pricingResult.setupFee }}</span>
                        </div>
                        <div class="flex justify-content-between text-sm">
                          <span class="text-600">Return Fee:</span>
                          <span class="font-semibold text-900">${{ pricingResult.returnFee }}</span>
                        </div>
                      </div>
                    </div>

                    <Button label="Export Rate Card" icon="pi pi-download" size="small" outlined class="w-full" />
                  </div>
                  <div v-else class="text-center text-600">
                    <i class="pi pi-calculator text-6xl mb-3 block" style="color: #E0E0E0;"></i>
                    <p class="text-sm m-0">Select parameters and click Calculate to see suggested pricing</p>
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
import Card from 'primevue/card'
import Button from 'primevue/button'
import Dropdown from 'primevue/dropdown'
import Divider from 'primevue/divider'

const performanceMetrics = ref([
  { 
    id: 1, 
    title: 'ACH Processing Volume', 
    value: '$2.4M',
    subtitle: 'Total volume processed',
    icon: 'pi-chart-line', 
    color: '#0D6EFD' 
  },
  { 
    id: 2, 
    title: 'Value-Added Services Revenue', 
    value: '$185,000',
    subtitle: 'YTD Revenue',
    icon: 'pi-dollar', 
    color: '#198754' 
  }
])

const resources = ref([
  {
    id: 1,
    title: 'Developer Documentation',
    description: 'View ACH Integration Developer Docs',
    icon: 'pi-code',
    color: '#0D6EFD',
    action: 'View Documentation',
    actionIcon: 'pi pi-external-link'
  },
  {
    id: 2,
    title: 'Hospitality Solutions',
    description: 'Download Hospitality Solutions One-Pager',
    icon: 'pi-building',
    color: '#6610F2',
    action: 'Download PDF',
    actionIcon: 'pi pi-download'
  },
  {
    id: 3,
    title: 'ACH 101 Training',
    description: 'Access ACH 101 Training Guide',
    icon: 'pi-book',
    color: '#198754',
    action: 'Access Guide',
    actionIcon: 'pi pi-book'
  },
  {
    id: 4,
    title: 'Campaign Templates',
    description: 'Download Merchant Outreach Email Campaign Template',
    icon: 'pi-envelope',
    color: '#FD7E14',
    action: 'Download Template',
    actionIcon: 'pi pi-download'
  }
])

// Pricing Calculator
const pricingCalculator = ref({
  partnerType: null,
  volumeBand: null,
  riskProfile: null,
  productMix: null
})

const pricingResult = ref(null)

const partnerTypes = ref([
  { label: 'Retail ISO', value: 'retail_iso' },
  { label: 'Embedded Partner', value: 'embedded' },
  { label: 'Biller', value: 'biller' },
  { label: 'Payment Facilitator', value: 'payfac' },
  { label: 'Direct Agent', value: 'direct_agent' }
])

const volumeBands = ref([
  { label: 'Under $50K', value: 'under_50k' },
  { label: '$50K - $250K', value: '50k_250k' },
  { label: '$250K - $1M', value: '250k_1m' },
  { label: '$1M - $5M', value: '1m_5m' },
  { label: 'Over $5M', value: 'over_5m' }
])

const riskProfiles = ref([
  { label: 'Low Risk', value: 'low' },
  { label: 'Medium Risk', value: 'medium' },
  { label: 'High Risk', value: 'high' }
])

const productMixes = ref([
  { label: 'ACH Only', value: 'ach_only' },
  { label: 'ACH + Card', value: 'ach_card' },
  { label: 'ACH + Value-Added Services', value: 'ach_vas' },
  { label: 'Full Suite', value: 'full_suite' }
])

// Pricing configuration table (normally this would come from Salesforce/API)
const pricingConfig = {
  retail_iso: {
    under_50k: { low: { percentage: 0.95, perTransaction: 0.30, monthlyFee: 25, setupFee: 100, returnFee: 5 } },
    '50k_250k': { low: { percentage: 0.85, perTransaction: 0.25, monthlyFee: 50, setupFee: 150, returnFee: 5 } },
    '250k_1m': { low: { percentage: 0.75, perTransaction: 0.20, monthlyFee: 75, setupFee: 200, returnFee: 4 } },
    '1m_5m': { low: { percentage: 0.65, perTransaction: 0.15, monthlyFee: 100, setupFee: 250, returnFee: 4 } },
    over_5m: { low: { percentage: 0.55, perTransaction: 0.10, monthlyFee: 150, setupFee: 300, returnFee: 3 } }
  },
  embedded: {
    under_50k: { low: { percentage: 0.90, perTransaction: 0.28, monthlyFee: 0, setupFee: 0, returnFee: 5 } },
    '50k_250k': { low: { percentage: 0.80, perTransaction: 0.23, monthlyFee: 0, setupFee: 0, returnFee: 5 } },
    '250k_1m': { low: { percentage: 0.70, perTransaction: 0.18, monthlyFee: 0, setupFee: 0, returnFee: 4 } },
    '1m_5m': { low: { percentage: 0.60, perTransaction: 0.13, monthlyFee: 0, setupFee: 0, returnFee: 4 } },
    over_5m: { low: { percentage: 0.50, perTransaction: 0.08, monthlyFee: 0, setupFee: 0, returnFee: 3 } }
  },
  biller: {
    under_50k: { low: { percentage: 0.85, perTransaction: 0.25, monthlyFee: 30, setupFee: 150, returnFee: 5 } },
    '50k_250k': { low: { percentage: 0.75, perTransaction: 0.20, monthlyFee: 60, setupFee: 200, returnFee: 5 } },
    '250k_1m': { low: { percentage: 0.65, perTransaction: 0.15, monthlyFee: 90, setupFee: 250, returnFee: 4 } },
    '1m_5m': { low: { percentage: 0.55, perTransaction: 0.10, monthlyFee: 120, setupFee: 300, returnFee: 4 } },
    over_5m: { low: { percentage: 0.45, perTransaction: 0.08, monthlyFee: 180, setupFee: 400, returnFee: 3 } }
  },
  payfac: {
    under_50k: { low: { percentage: 0.95, perTransaction: 0.30, monthlyFee: 50, setupFee: 500, returnFee: 6 } },
    '50k_250k': { low: { percentage: 0.85, perTransaction: 0.25, monthlyFee: 100, setupFee: 750, returnFee: 6 } },
    '250k_1m': { low: { percentage: 0.75, perTransaction: 0.20, monthlyFee: 150, setupFee: 1000, returnFee: 5 } },
    '1m_5m': { low: { percentage: 0.65, perTransaction: 0.15, monthlyFee: 200, setupFee: 1500, returnFee: 5 } },
    over_5m: { low: { percentage: 0.55, perTransaction: 0.10, monthlyFee: 300, setupFee: 2000, returnFee: 4 } }
  },
  direct_agent: {
    under_50k: { low: { percentage: 0.95, perTransaction: 0.30, monthlyFee: 20, setupFee: 75, returnFee: 5 } },
    '50k_250k': { low: { percentage: 0.85, perTransaction: 0.25, monthlyFee: 40, setupFee: 125, returnFee: 5 } },
    '250k_1m': { low: { percentage: 0.75, perTransaction: 0.20, monthlyFee: 60, setupFee: 175, returnFee: 4 } },
    '1m_5m': { low: { percentage: 0.65, perTransaction: 0.15, monthlyFee: 80, setupFee: 225, returnFee: 4 } },
    over_5m: { low: { percentage: 0.55, perTransaction: 0.10, monthlyFee: 120, setupFee: 275, returnFee: 3 } }
  }
}

const calculatePricing = () => {
  const { partnerType, volumeBand, riskProfile, productMix } = pricingCalculator.value
  
  if (!partnerType || !volumeBand || !riskProfile || !productMix) {
    alert('Please select all parameters before calculating')
    return
  }

  // Lookup base pricing from config
  const baseRates = pricingConfig[partnerType.value]?.[volumeBand.value]?.[riskProfile.value]
  
  if (!baseRates) {
    pricingResult.value = {
      percentage: 0.85,
      perTransaction: 0.25,
      monthlyFee: 50,
      setupFee: 150,
      returnFee: 5
    }
    return
  }

  // Apply product mix adjustments
  let adjustedRates = { ...baseRates }
  
  if (productMix.value === 'ach_card') {
    adjustedRates.percentage = (adjustedRates.percentage * 0.95).toFixed(2)
  } else if (productMix.value === 'ach_vas') {
    adjustedRates.percentage = (adjustedRates.percentage * 0.92).toFixed(2)
  } else if (productMix.value === 'full_suite') {
    adjustedRates.percentage = (adjustedRates.percentage * 0.88).toFixed(2)
    adjustedRates.perTransaction = (adjustedRates.perTransaction * 0.90).toFixed(2)
  }

  // Apply risk profile adjustments
  if (riskProfile.value === 'medium') {
    adjustedRates.percentage = (parseFloat(adjustedRates.percentage) * 1.15).toFixed(2)
    adjustedRates.perTransaction = (parseFloat(adjustedRates.perTransaction) * 1.10).toFixed(2)
  } else if (riskProfile.value === 'high') {
    adjustedRates.percentage = (parseFloat(adjustedRates.percentage) * 1.35).toFixed(2)
    adjustedRates.perTransaction = (parseFloat(adjustedRates.perTransaction) * 1.25).toFixed(2)
    adjustedRates.monthlyFee = Math.round(adjustedRates.monthlyFee * 1.5)
  }

  pricingResult.value = adjustedRates
}
</script>

