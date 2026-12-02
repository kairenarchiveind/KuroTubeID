import { logger } from '../../utils/logger';

export interface ChangeEventPayload {
  collection: string;
  action: 'create' | 'update' | 'delete';
  docId: string;
  doc?: any;
}

type Listener = (event: ChangeEventPayload) => void;

class LocalEventBus {
  private listeners: Set<Listener> = new Set();
  private channel: BroadcastChannel | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.channel = new BroadcastChannel('kurotube_event_bus');
        (this.channel as unknown as { unref?: () => void }).unref?.();
        this.channel.onmessage = (msg) => {
          if (msg.data) {
            this.notifyLocal(msg.data);
          }
        };
      } catch (e) {
        logger.warn('eventBus', 'BroadcastChannel tidak tersedia', { err: e });
      }
    }
  }

  public emit(payload: ChangeEventPayload) {
    this.notifyLocal(payload);
    if (this.channel) {
      try {
        this.channel.postMessage(payload);
      } catch (e) {}
    }
  }

  private notifyLocal(payload: ChangeEventPayload) {
    this.listeners.forEach((fn) => {
      try {
        fn(payload);
      } catch (err) {
        logger.error('eventBus', 'Error pada listener EventBus', { err });
      }
    });
  }

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }
}

export const eventBus = new LocalEventBus();
