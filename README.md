# Partner Hub Prototype

A Vue.js + PrimeVue dashboard prototype for Partner Hub.

## Features

- 📊 Dashboard with key metrics (Total Merchants, Monthly Transactions, etc.)
- 🔔 General Notifications section
- 🎨 Modern UI with responsive design
- 🚀 Built with Vue 3 + Vite + PrimeVue

## Setup Instructions

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── Header.vue           # Top header with user info
│   ├── Sidebar.vue          # Left navigation sidebar
│   ├── MetricCard.vue       # Reusable metric card component
│   └── NotificationCard.vue # Notification item component
├── views/
│   └── Dashboard.vue        # Main dashboard page
├── router/
│   └── index.js            # Vue Router configuration
├── App.vue                 # Root component
├── main.js                 # App entry point
└── style.css              # Global styles

```

## Customization

### Colors

The color palette is defined in `src/style.css` under `:root`. Update these variables to match your brand colors:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #1e40af;
  --accent-color: #3b82f6;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
}
```

### Adding More Pages

1. Create a new component in `src/views/`
2. Add the route in `src/router/index.js`
3. Add navigation link in `src/components/Sidebar.vue`

## Technologies Used

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next generation frontend tooling
- **PrimeVue** - Rich UI component library
- **Vue Router** - Official router for Vue.js
- **PrimeIcons** - Icon library

## Notes

This is a prototype version. The layout and colors can be adjusted once you provide the reference images. The current design uses a professional blue color scheme with a modern card-based layout.
