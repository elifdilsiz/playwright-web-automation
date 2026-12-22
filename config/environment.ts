export const environment = {
  baseURL: process.env.BASE_URL || 'https://automationexercise.com',
  isCI: Boolean(process.env.CI),
  timeout: 45_000,
  workers: 1,
  
} as const;
