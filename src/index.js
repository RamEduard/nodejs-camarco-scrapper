import { CamarcoApi } from './infrastructure/camarco-api.js';
import { NotificationAdapterFactory } from './infrastructure/notification-adapter-factory.js';
import { GetCacIndex } from './application/get-cac-index.js';

async function main() {
  try {
    const camarcoApi = new CamarcoApi();
    const notificationAdapter = NotificationAdapterFactory.create();
    
    const useCase = new GetCacIndex(camarcoApi, notificationAdapter);
    const result = await useCase.execute();

    console.log('Extraction complete:', result);
  } catch (error) {
    console.error('Application Error:', error.message);
    process.exit(1);
  }
}

main();
