import { MacOSNotificationAdapter } from './macos-notification-adapter.js';
import { ConsoleNotificationAdapter } from './console-notification-adapter.js';

export class NotificationAdapterFactory {
  static create() {
    // Detect if running on macOS and NOT in a containerized environment (simplistic check)
    // We can use process.platform and check for typical Docker markers if needed.
    const isMac = process.platform === 'darwin';
    const isDocker = process.env.IS_DOCKER === 'true' || false;

    if (isMac && !isDocker) {
      return new MacOSNotificationAdapter();
    }

    return new ConsoleNotificationAdapter();
  }
}
