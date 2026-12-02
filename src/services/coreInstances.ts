import { LocalAuthService } from './local/LocalAuthService';
import { LocalDataService } from './local/LocalDataService';
import { LocalPushService } from './local/LocalPushService';

export const authService = new LocalAuthService();
export const dataService = new LocalDataService(() => authService.getCurrentUser());
export const pushService = new LocalPushService();
