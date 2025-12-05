export const environment = {
  isProduction: import.meta.env.PROD,
  isDevelopment: import.meta.env.DEV,
  
  apiUrl: import.meta.env.VITE_API_URL || 'https://api.mindfulspace.app/v1',
  appUrl: import.meta.env.VITE_APP_URL || 'https://mindfulspace.app',
  
  analytics: {
    googleAnalyticsId: import.meta.env.VITE_GA_ID,
    hotjarId: import.meta.env.VITE_HOTJAR_ID,
  },
  
  features: {
    enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    enableErrorTracking: import.meta.env.VITE_ENABLE_ERROR_TRACKING === 'true',
  },
} as const;