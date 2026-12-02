import { authService, dataService, pushService } from './coreInstances';
import { LocalStorageService } from './local/LocalStorageService';
import { LocalFunctionsService } from './local/LocalFunctionsService';
import { ensureInitialDemoSeedReady } from './seedData';
import { logger } from '../utils/logger';

export { authService, dataService, pushService };
export const storageService = new LocalStorageService();
export const functionsService = new LocalFunctionsService(() => authService.getCurrentUser());

if (typeof window !== 'undefined') {
  ensureInitialDemoSeedReady()
    .then(async () => {
      const activeUid = localStorage.getItem('kurotube_active_uid');
      if (activeUid && !authService.getCurrentUser()) {
        try {
          await authService.switchUser(activeUid);
        } catch {}
      }
    })
    .catch((err) => {
      logger.warn('services', 'Gagal melakukan seeding demo data', { err });
    });
}

export * from './types';
export * from './policy';
