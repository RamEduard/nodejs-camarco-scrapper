import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execPromise = promisify(exec);

export class MacOSNotificationAdapter {
  async notify(message) {
    const appleScript = `display notification "${message}" with title "CAMARCO Index" subtitle "Actualización"`;
    try {
      await execPromise(`osascript -e '${appleScript}'`);
    } catch (error) {
      console.error('Error triggering MacOS notification:', error.message);
    }
  }
}
