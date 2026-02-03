export class ConsoleNotificationAdapter {
  async notify(message) {
    console.log('--- NOTIFICATION ---');
    console.log(message);
    console.log('--------------------');
  }
}
