<template>
  <div>
    <NuxtRouteAnnouncer />
    <AppLayout
      @open-add-modal="handleOpenAddModal"
      @update-search="handleUpdateSearch"
    >
      <CounterPage 
        ref="counterPageRef"
      />
    </AppLayout>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppLayout from '../modules/shared/components/AppLayout.vue'
import CounterPage from '../modules/counter/components/CounterPage.vue'

const counterPageRef = ref()

const handleOpenAddModal = () => {
  if (counterPageRef.value) {
    counterPageRef.value.openModal()
  }
}

const handleUpdateSearch = (query) => {
  if (counterPageRef.value) {
    counterPageRef.value.updateSearchQuery(query)
  }
}
</script>

<style>
/* Color Palette - Design System */
:root {
  /* Primary Colors */
  --color-primary: #3b82f6;
  --color-primary-dark: #2563eb;
  --color-primary-light: #93c5fd;
  
  /* Secondary Colors */
  --color-secondary: #6b7280;
  --color-secondary-dark: #4b5563;
  --color-secondary-light: #d1d5db;
  
  /* Semantic Colors */
  --color-success: #10b981;
  --color-success-dark: #059669;
  --color-success-light: #a7f3d0;
  
  --color-warning: #f59e0b;
  --color-warning-dark: #d97706;
  --color-warning-light: #fde68a;
  
  --color-error: #ef4444;
  --color-error-dark: #dc2626;
  --color-error-light: #fca5a5;
  
  /* Neutral Colors */
  --color-white: #ffffff;
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-gray-300: #d1d5db;
  --color-gray-400: #9ca3af;
  --color-gray-500: #6b7280;
  --color-gray-600: #4b5563;
  --color-gray-700: #374151;
  --color-gray-800: #1f2937;
  --color-gray-900: #111827;
  --color-black: #000000;
  
  /* Background Colors */
  --bg-body: var(--color-gray-50);
  --bg-card: var(--color-white);
  --bg-hover: var(--color-gray-100);
  
  /* Text Colors */
  --text-primary: var(--color-gray-900);
  --text-secondary: var(--color-gray-600);
  --text-muted: var(--color-gray-500);
  --text-inverse: var(--color-white);
  
  /* Border Colors */
  --border-light: var(--color-gray-200);
  --border-medium: var(--color-gray-300);
  --border-dark: var(--color-gray-400);
  
  /* Interactive States */
  --color-hover: var(--color-gray-100);
  --color-active: var(--color-gray-200);
  --color-focus: var(--color-primary);
  --color-disabled: var(--color-gray-300);

  /* Brand Colors - Based on current palette */
  --color-brand-primary: #ff00c8;    /* Magenta/Pink */
  --color-brand-secondary: #00ffcc;  /* Cyan/Teal */
  
  /* Component semantic colors */
  --color-accent: var(--color-brand-primary);
  --color-accent-hover: #e600b3;
  --color-accent-light: #ff66d9;
  
  --color-secondary-accent: var(--color-brand-secondary);
  --color-secondary-accent-hover: #00e6b8;
  --color-secondary-accent-light: #66ffdd;
  
  /* Interactive states */
  --color-button-primary: var(--color-brand-secondary);
  --color-button-primary-hover: var(--color-secondary-accent-hover);
  --color-button-primary-text: #0c0c1d;
  
  --color-button-secondary: var(--color-brand-primary);
  --color-button-secondary-hover: var(--color-accent-hover);
  --color-button-secondary-text: var(--color-white);
  
  --color-button-outline: var(--color-white);
  --color-button-outline-border: var(--border-light);
  --color-button-outline-hover: #f0f0ff;
  
  /* Form elements */
  --color-input-border: var(--border-light);
  --color-input-focus: var(--color-accent);
  --color-input-background: var(--color-white);
  
  /* Cards and containers */
  --color-card-background: var(--color-white);
  --color-card-border: var(--border-light);
  --color-card-shadow: rgba(12, 12, 29, 0.05);
  
  /* Special backgrounds */
  --color-filter-active: #f0f0ff;
  --color-dark-text: #0c0c1d;
}

/* Dark mode support (optional) */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-body: var(--color-gray-900);
    --bg-card: var(--color-gray-800);
    --bg-hover: var(--color-gray-700);
    
    --text-primary: var(--color-white);
    --text-secondary: var(--color-gray-300);
    --text-muted: var(--color-gray-400);
    
    --border-light: var(--color-gray-700);
    --border-medium: var(--color-gray-600);
    --border-dark: var(--color-gray-500);
  }
}

/* Global styles */
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: var(--text-primary);
  background: var(--bg-body);
}

h1, h2, h3, h4, h5, h6 {
  margin-top: 0;
  line-height: 1.2;
}

button {
  cursor: pointer;
  font-family: inherit;
}

button:disabled {
  cursor: not-allowed;
}

input, select {
  font-family: inherit;
}

/* Utility classes */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.text-center {
  text-align: center;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
