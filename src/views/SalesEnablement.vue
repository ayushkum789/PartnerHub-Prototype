<template>
  <div>
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-4xl font-bold text-900 m-0">Sales Enablement</h1>
          
        </div>
        
      </div>

      <!-- Product Overviews Section -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Product Overviews</h2>
           
          </div>
        </template>
        <template #content>
          <div class="grid">
            <!-- ACH -->
            <div class="col-12 md:col-4">
              <Card class="h-full" style="background: linear-gradient(135deg, #E7F1FF 0%, #D1E7FF 100%);">
                <template #content>
                  <div class="flex align-items-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      style="background-color: rgba(13, 110, 253, 0.2); color: #0D6EFD; width: 3.5rem; height: 3.5rem; flex-shrink: 0;"
                    >
                      <i class="pi pi-chart-line text-3xl"></i>
                    </div>
                    <div class="flex-1">
                      <div class="text-sm text-600 mb-1">ACH</div>
                      <div class="text-3xl font-bold text-900">$2.4M</div>
                      <div class="text-xs text-600 mt-1">Total volume processed</div>
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- Value Add -->
            <div class="col-12 md:col-4">
              <Card class="h-full" style="background: linear-gradient(135deg, #D4EDDA 0%, #C3E6CB 100%);">
                <template #content>
                  <div class="flex align-items-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      style="background-color: rgba(25, 135, 84, 0.2); color: #198754; width: 3.5rem; height: 3.5rem; flex-shrink: 0;"
                    >
                      <i class="pi pi-dollar text-3xl"></i>
                    </div>
                    <div class="flex-1">
                      <div class="text-sm text-600 mb-1">Value Add</div>
                      <div class="text-3xl font-bold text-900">$185,000</div>
                      <div class="text-xs text-600 mt-1">YTD Revenue</div>
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- Dev Docs Links -->
            <div class="col-12 md:col-4">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200" style="background: linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%);">
                <template #content>
                  <div class="flex align-items-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round"
                      style="background-color: rgba(102, 16, 242, 0.2); color: #6610F2; width: 3.5rem; height: 3.5rem; flex-shrink: 0;"
                    >
                      <i class="pi pi-code text-3xl"></i>
                    </div>
                    <div class="flex-1">
                      <div class="text-sm text-600 mb-1">Dev Docs Links</div>
                      <div class="text-lg font-bold text-900 mb-1">Developer Documentation</div>
                      <Button label="View Docs" icon="pi pi-external-link" size="small" text class="p-0" />
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </div>
        </template>
      </Card>

      <!-- Sales Enablement Resources -->
      <Card class="mb-4 shadow-2">
        <template #header>
          <div class="p-3">
            <h2 class="text-xl font-semibold text-900 m-0">Sales Enablement</h2>
            
          </div>
        </template>
        <template #content>
          <div class="grid">
            <!-- Vertical One-Pagers -->
            <div class="col-12 sm:col-6 md:col-4">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:scale-105" v-tooltip.top="'Click to download'">
                <template #content>
                  <div class="flex flex-column align-items-center text-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round-lg"
                      style="background-color: rgba(102, 16, 242, 0.1); color: #6610F2; width: 4rem; height: 4rem;"
                    >
                      <i class="pi pi-building text-3xl"></i>
                    </div>
                    <div>
                      <h4 class="text-lg font-semibold text-900 mb-2">Vertical One-Pagers</h4>
                      <p class="text-sm text-600 m-0 mb-3">Industry-specific solution briefs and use cases</p>
                      <Button 
                        label="Download" 
                        icon="pi pi-download"
                        size="small" 
                        outlined 
                      />
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- ACH 101 -->
            <div class="col-12 sm:col-6 md:col-4">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:scale-105" v-tooltip.top="'Click to access guide'">
                <template #content>
                  <div class="flex flex-column align-items-center text-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round-lg"
                      style="background-color: rgba(25, 135, 84, 0.1); color: #198754; width: 4rem; height: 4rem;"
                    >
                      <i class="pi pi-book text-3xl"></i>
                    </div>
                    <div>
                      <h4 class="text-lg font-semibold text-900 mb-2">ACH 101</h4>
                      <p class="text-sm text-600 m-0 mb-3">Comprehensive ACH training guide for partners</p>
                      <Button 
                        label="Access Guide" 
                        icon="pi pi-book"
                        size="small" 
                        outlined 
                      />
                    </div>
                  </div>
                </template>
              </Card>
            </div>

            <!-- Campaign Templates -->
            <div class="col-12 sm:col-6 md:col-4">
              <Card class="h-full cursor-pointer hover:shadow-4 transition-all transition-duration-200 hover:scale-105" v-tooltip.top="'Click to download template'">
                <template #content>
                  <div class="flex flex-column align-items-center text-center gap-3">
                    <div 
                      class="flex align-items-center justify-content-center border-round-lg"
                      style="background-color: rgba(253, 126, 20, 0.1); color: #FD7E14; width: 4rem; height: 4rem;"
                    >
                      <i class="pi pi-envelope text-3xl"></i>
                    </div>
                    <div>
                      <h4 class="text-lg font-semibold text-900 mb-2">Campaign Templates</h4>
                      <p class="text-sm text-600 m-0 mb-3">Email and outreach campaign templates</p>
                      <Button 
                        label="Download Template" 
                        icon="pi pi-download"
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

      <!-- Agent/ISO Pricing Tool -->
      <Card class="shadow-2" style="background: linear-gradient(135deg, #FFF9E6 0%, #FFF3CD 100%);">
        <template #header>
          <div class="p-3">
            <h2 class="text-2xl font-semibold text-900 m-0">Agent/ISO Pricing Tool</h2>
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

            <!-- Pricing Suggestion Results -->
            <div class="col-12 lg:col-4">
              <Card class="h-full" style="background: white;">
                <template #header>
                  <div class="p-3 bg-primary">
                    <h3 class="text-lg font-semibold text-white m-0">Pricing Suggestion</h3>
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

                    <!-- <Button label="Export Rate Card" icon="pi pi-download" size="small" outlined class="w-full" /> -->
                  </div>
                  <div v-else class="text-center text-600">
                    <i class="pi pi-calculator text-6xl mb-3 block" style="color: #E0E0E0;"></i>
                    <p class="text-sm m-0">Select parameters and click Calculate to see pricing suggestion</p>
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

