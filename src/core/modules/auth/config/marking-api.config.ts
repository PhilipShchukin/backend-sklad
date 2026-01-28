export const MarkingApiConfig = {
  BASE_URL:  process.env.MARKING_API_URL ||  'https://sandbox-api.datamark.by',
  SANDBOX_URL: 'https://sandbox-api.datamark.by',
  AUTH_TOKEN_EXPIRY: 3600, // 1 час (из документации)
};