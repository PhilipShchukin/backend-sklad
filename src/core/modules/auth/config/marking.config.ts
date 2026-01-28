import * as dotenv from 'dotenv';

dotenv.config();

export const markingApiConfig = {
  username: process.env.MARKING_API_USERNAME,
  password: process.env.MARKING_API_PASSWORD || 'q%%0X!6YKw',
  orderCheckIntervalMs: parseInt(
    process.env.MARKING_API_ORDER_CHECK_INTERVAL_MS || '10000',
    10,
  ),
  orderMaxAttempts: parseInt(
    process.env.MARKING_API_ORDER_MAX_CHECK_ATTEMPTS || '15',
    10,
  ),
  orderAutoDownload: process.env.MARKING_API_ORDER_AUTO_DOWNLOAD === 'true',
};
