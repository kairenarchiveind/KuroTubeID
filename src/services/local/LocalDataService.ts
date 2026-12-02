import {
  DataService,
  QueryOptions,
  QueryResult,
  Unsubscribe,
  AuthUser,
  UserRole
} from '../types';
import { idbGet, idbPut, idbDelete, idbGetAll, idbClear, COLLECTIONS } from './indexedDb';
import { eventBus } from './eventBus';
import { generateId } from './crypto';
import { checkPolicy, PolicyContext } from '../policy';
import { logger } from '../../utils/logger';

export class LocalDataService implements DataService {
  private getCurrentUserFn: () => AuthUser | null;

  constructor(getCurrentUserFn: () => AuthUser | null) {
    this.getCurrentUserFn = getCurrentUserFn;
  }

  private getPolicyContext(): PolicyContext {
    const user = this.getCurrentUserFn();
    return {
      currentUser: user,
      currentRole: user ? (user.role as UserRole) : 'guest'
    };
  }

  async getDocument<T = any>(collection: string, docId: string): Promise<T | null> {
    const doc = await idbGet<T>(collection, docId);
    if (!doc) return null;

    const ctx = this.getPolicyContext();
    checkPolicy(collection, 'read', ctx, doc);
    return doc;
  }

  async setDocument<T = any>(
    collection: string,
    docId: string,
    data: Partial<T>,
    merge = true
  ): Promise<void> {
    const existing = await idbGet<any>(collection, docId);
    const ctx = this.getPolicyContext();

    const mergedData = merge && existing ? { ...existing, ...data, id: docId } : { ...data, id: docId };

    if (existing) {
      checkPolicy(collection, 'update', ctx, existing, mergedData);
    } else {
      checkPolicy(collection, 'create', ctx, mergedData);
    }

    await idbPut(collection, mergedData);
    eventBus.emit({
      collection,
      action: existing ? 'update' : 'create',
      docId,
      doc: mergedData
    });
  }

  async createDocument<T = any>(
    collection: string,
    data: Omit<T, 'id'>,
    customId?: string
  ): Promise<string> {
    const docId = customId || generateId(collection.slice(0, 3));
    const fullDoc = { ...data, id: docId } as any;

    const ctx = this.getPolicyContext();
    checkPolicy(collection, 'create', ctx, fullDoc);

    await idbPut(collection, fullDoc);
    eventBus.emit({
      collection,
      action: 'create',
      docId,
      doc: fullDoc
    });

    return docId;
  }

  async deleteDocument(collection: string, docId: string): Promise<void> {
    const existing = await idbGet<any>(collection, docId);
    if (!existing) return;

    const ctx = this.getPolicyContext();
    checkPolicy(collection, 'delete', ctx, existing);

    await idbDelete(collection, docId);
    eventBus.emit({
      collection,
      action: 'delete',
      docId,
      doc: existing
    });
  }

  async queryDocuments<T = any>(
    collection: string,
    options: QueryOptions = {}
  ): Promise<QueryResult<T>> {
    let all = await idbGetAll<T>(collection);
    const ctx = this.getPolicyContext();

    all = all.filter((doc) => {
      try {
        checkPolicy(collection, 'read', ctx, doc);
        return true;
      } catch {
        return false;
      }
    });

    if (options.filters && options.filters.length > 0) {
      all = all.filter((doc: any) => {
        return options.filters!.every((filter) => {
          const val = doc[filter.field];
          switch (filter.op) {
            case '==':
              return val === filter.value;
            case '!=':
              return val !== filter.value;
            case '<':
              return val < filter.value;
            case '<=':
              return val <= filter.value;
            case '>':
              return val > filter.value;
            case '>=':
              return val >= filter.value;
            case 'in':
              return Array.isArray(filter.value) && filter.value.includes(val);
            case 'array-contains':
              return Array.isArray(val) && val.includes(filter.value);
            default:
              return true;
          }
        });
      });
    }

    const totalCount = all.length;

    if (options.sorts && options.sorts.length > 0) {
      all.sort((a: any, b: any) => {
        for (const sort of options.sorts!) {
          const aVal = a[sort.field];
          const bVal = b[sort.field];
          if (aVal === bVal) continue;
          if (aVal === undefined || aVal === null) return 1;
          if (bVal === undefined || bVal === null) return -1;

          const cmp = aVal > bVal ? 1 : -1;
          return sort.direction === 'desc' ? -cmp : cmp;
        }
        return 0;
      });
    }

    if (options.startAfter !== undefined) {
      const idx = all.findIndex((d: any) => d.id === options.startAfter || d === options.startAfter);
      if (idx !== -1) {
        all = all.slice(idx + 1);
      }
    }

    const limit = options.limit || 50;
    const paginatedDocs = all.slice(0, limit);
    const hasMore = all.length > limit;
    const lastVisible = paginatedDocs.length > 0 ? (paginatedDocs[paginatedDocs.length - 1] as any).id : null;

    return {
      docs: paginatedDocs,
      hasMore,
      lastVisible,
      totalCount
    };
  }

  subscribeDocument<T = any>(
    collection: string,
    docId: string,
    callback: (doc: T | null) => void
  ): Unsubscribe {
    this.getDocument<T>(collection, docId)
      .then(callback)
      .catch(() => callback(null));

    return eventBus.subscribe((e) => {
      if (e.collection === collection && e.docId === docId) {
        if (e.action === 'delete') {
          callback(null);
        } else {
          this.getDocument<T>(collection, docId)
            .then(callback)
            .catch(() => callback(null));
        }
      }
    });
  }

  subscribeQuery<T = any>(
    collection: string,
    options: QueryOptions,
    callback: (result: QueryResult<T>) => void
  ): Unsubscribe {
    this.queryDocuments<T>(collection, options)
      .then(callback)
      .catch((err) => {
        logger.error('LocalDataService', 'Error saat query dokumen', { collection, err });
        callback({ docs: [], hasMore: false });
      });

    return eventBus.subscribe((e) => {
      if (e.collection === collection) {
        this.queryDocuments<T>(collection, options)
          .then(callback)
          .catch(() => {});
      }
    });
  }

  async exportAllData(): Promise<Record<string, any[]>> {
    const backup: Record<string, any[]> = {};
    for (const col of COLLECTIONS) {
      if (col === 'blobs') continue;
      try {
        backup[col] = await idbGetAll(col);
      } catch (e) {
        backup[col] = [];
      }
    }
    return backup;
  }

  async resetAllData(): Promise<void> {
    for (const col of COLLECTIONS) {
      try {
        await idbClear(col);
      } catch (e) {
        logger.error('LocalDataService', `Gagal mengosongkan ${col}`, { err: e });
      }
    }
  }

  async seedDemoData(): Promise<void> {}
}
