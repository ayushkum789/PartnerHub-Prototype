import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import App from './App.vue'
import router from './router'

// PrimeVue CSS
import 'primevue/resources/themes/lara-light-blue/theme.css'
import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

// PrimeVue Directives
import Tooltip from 'primevue/tooltip'

// PrimeVue Components
import Card from 'primevue/card'
import Button from 'primevue/button'
import Badge from 'primevue/badge'
import Chip from 'primevue/chip'
import Tag from 'primevue/tag'
import Panel from 'primevue/panel'
import Divider from 'primevue/divider'
import InputText from 'primevue/inputtext'
import Avatar from 'primevue/avatar'
import Menu from 'primevue/menu'
import Dropdown from 'primevue/dropdown'

const app = createApp(App)

app.use(PrimeVue)
app.use(router)

// Register PrimeVue directives
app.directive('tooltip', Tooltip)

// Register PrimeVue components globally
app.component('Card', Card)
app.component('Button', Button)
app.component('Badge', Badge)
app.component('Chip', Chip)
app.component('Tag', Tag)
app.component('Panel', Panel)
app.component('Divider', Divider)
app.component('InputText', InputText)
app.component('Avatar', Avatar)
app.component('Menu', Menu)
app.component('Dropdown', Dropdown)

app.mount('#app')
