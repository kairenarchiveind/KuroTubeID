import { useAppStore } from '../store/useAppStore';

export type DevicePermissionId =
  | 'camera'
  | 'microphone'
  | 'storage'
  | 'phone'
  | 'contacts'
  | 'location'
  | 'calendar'
  | 'sensors'
  | 'notifications';

export type PermissionGrantState = 'granted' | 'denied' | 'prompt' | 'unsupported';

export interface DeviceStorageSummary {
  internalTotalBytes: number;
  internalFreeBytes: number;
  hasSdCard: boolean;
  sdTotalBytes: number;
  sdFreeBytes: number;
}

export interface DevicePermissionsSnapshot {
  isAndroidNative: boolean;
  camera: PermissionGrantState;
  microphone: PermissionGrantState;
  storage: PermissionGrantState;
  allFilesAccess: boolean;
  phone: PermissionGrantState;
  contacts: PermissionGrantState;
  location: PermissionGrantState;
  calendar: PermissionGrantState;
  sensors: PermissionGrantState;
  notifications: PermissionGrantState;
  storageMode: 'all_files' | 'scoped_media' | 'legacy_storage' | 'web_file_picker';
  sdkInt: number | null;
  storageSummary: DeviceStorageSummary | null;
}

export interface AndroidPermissionDetailPayload {
  camera?: boolean;
  audio?: boolean;
  storage?: boolean;
  allFilesAccess?: boolean;
  phone?: boolean;
  contacts?: boolean;
  location?: boolean;
  calendar?: boolean;
  sensors?: boolean;
  notifications?: boolean;
  storageMode?: string;
  sdkInt?: number;
}

function getBridge() {
  if (typeof window === 'undefined') return undefined;
  return window.AndroidPermission;
}

export function isAndroidPermissionBridgeAvailable(): boolean {
  const bridge = getBridge();
  if (!bridge) return false;
  if (typeof bridge.isAvailable === 'function') {
    try {
      return Boolean(bridge.isAvailable());
    } catch {
      return false;
    }
  }
  return (
    typeof bridge.getPermissionStatusesJson === 'function' ||
    typeof bridge.requestOfficialPermissions === 'function' ||
    typeof bridge.openAppSettings === 'function'
  );
}

export function readDeviceStorageSummary(): DeviceStorageSummary | null {
  const bridge = getBridge();
  if (!bridge || typeof bridge.getStorageSummaryJson !== 'function') return null;
  try {
    const raw = bridge.getStorageSummaryJson();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DeviceStorageSummary>;
    return {
      internalTotalBytes: Number(parsed.internalTotalBytes) || 0,
      internalFreeBytes: Number(parsed.internalFreeBytes) || 0,
      hasSdCard: Boolean(parsed.hasSdCard),
      sdTotalBytes: Number(parsed.sdTotalBytes) || 0,
      sdFreeBytes: Number(parsed.sdFreeBytes) || 0,
    };
  } catch {
    return null;
  }
}

export function parseAndroidPermissionEventDetail(
  detail: unknown
): AndroidPermissionDetailPayload | null {
  if (!detail || typeof detail !== 'object') return null;
  const obj = detail as Record<string, unknown>;
  const parsed: AndroidPermissionDetailPayload = {};
  if (typeof obj.camera === 'boolean') parsed.camera = obj.camera;
  if (typeof obj.audio === 'boolean') parsed.audio = obj.audio;
  if (typeof obj.storage === 'boolean') parsed.storage = obj.storage;
  if (typeof obj.allFilesAccess === 'boolean') parsed.allFilesAccess = obj.allFilesAccess;
  if (typeof obj.phone === 'boolean') parsed.phone = obj.phone;
  if (typeof obj.contacts === 'boolean') parsed.contacts = obj.contacts;
  if (typeof obj.location === 'boolean') parsed.location = obj.location;
  if (typeof obj.calendar === 'boolean') parsed.calendar = obj.calendar;
  if (typeof obj.sensors === 'boolean') parsed.sensors = obj.sensors;
  if (typeof obj.notifications === 'boolean') parsed.notifications = obj.notifications;
  if (typeof obj.storageMode === 'string') parsed.storageMode = obj.storageMode;
  if (typeof obj.sdkInt === 'number') parsed.sdkInt = obj.sdkInt;
  return parsed;
}

function readWebNotificationState(): PermissionGrantState {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  const perm = window.Notification.permission;
  if (perm === 'granted') return 'granted';
  if (perm === 'denied') return 'denied';
  return 'prompt';
}

function resolveStorageMode(
  rawMode: string | undefined,
  allFiles: boolean,
  sdkInt: number | null
): DevicePermissionsSnapshot['storageMode'] {
  if (rawMode === 'all_files' || allFiles) return 'all_files';
  if (rawMode === 'legacy_storage') return 'legacy_storage';
  if (rawMode === 'scoped_media') return 'scoped_media';
  if (sdkInt !== null && sdkInt < 30) return 'legacy_storage';
  return 'scoped_media';
}

export function readDevicePermissionsSnapshot(): DevicePermissionsSnapshot {
  const bridge = getBridge();
  const isAndroidNative = isAndroidPermissionBridgeAvailable();
  const storePerms = useAppStore.getState().permissionsState;

  if (isAndroidNative && bridge) {
    let cameraGranted = Boolean(storePerms.camera);
    let audioGranted = Boolean(storePerms.microphone);
    let storageGranted = Boolean(storePerms.storage);
    let allFilesAccess = false;
    let phoneGranted = Boolean(storePerms.phone);
    let contactsGranted = Boolean(storePerms.contacts);
    let locationGranted = Boolean(storePerms.location);
    let calendarGranted = Boolean(storePerms.calendar);
    let sensorsGranted = Boolean(storePerms.sensors);
    let notifGranted = false;
    let rawStorageMode: string | undefined;
    let sdkInt: number | null = null;

    if (typeof bridge.getPermissionStatusesJson === 'function') {
      try {
        const raw = bridge.getPermissionStatusesJson();
        const parsed = JSON.parse(raw) as AndroidPermissionDetailPayload;
        if (typeof parsed.camera === 'boolean') cameraGranted = parsed.camera;
        if (typeof parsed.audio === 'boolean') audioGranted = parsed.audio;
        if (typeof parsed.storage === 'boolean') storageGranted = parsed.storage;
        if (typeof parsed.allFilesAccess === 'boolean') allFilesAccess = parsed.allFilesAccess;
        if (typeof parsed.phone === 'boolean') phoneGranted = parsed.phone;
        if (typeof parsed.contacts === 'boolean') contactsGranted = parsed.contacts;
        if (typeof parsed.location === 'boolean') locationGranted = parsed.location;
        if (typeof parsed.calendar === 'boolean') calendarGranted = parsed.calendar;
        if (typeof parsed.sensors === 'boolean') sensorsGranted = parsed.sensors;
        if (typeof parsed.notifications === 'boolean') notifGranted = parsed.notifications;
        if (typeof parsed.storageMode === 'string') rawStorageMode = parsed.storageMode;
        if (typeof parsed.sdkInt === 'number') sdkInt = parsed.sdkInt;
      } catch {
        // Fallback to individual bridge checks below
      }
    }

    if (typeof bridge.hasCameraPermission === 'function') {
      try {
        cameraGranted = Boolean(bridge.hasCameraPermission());
      } catch {}
    }
    if (typeof bridge.hasAudioPermission === 'function') {
      try {
        audioGranted = Boolean(bridge.hasAudioPermission());
      } catch {}
    }
    if (typeof bridge.hasStoragePermission === 'function') {
      try {
        storageGranted = Boolean(bridge.hasStoragePermission());
      } catch {}
    }
    if (typeof bridge.hasAllFilesAccess === 'function') {
      try {
        allFilesAccess = Boolean(bridge.hasAllFilesAccess());
      } catch {}
    }
    if (typeof bridge.hasPhonePermission === 'function') {
      try {
        phoneGranted = Boolean(bridge.hasPhonePermission());
      } catch {}
    }
    if (typeof bridge.hasContactsPermission === 'function') {
      try {
        contactsGranted = Boolean(bridge.hasContactsPermission());
      } catch {}
    }
    if (typeof bridge.hasLocationPermission === 'function') {
      try {
        locationGranted = Boolean(bridge.hasLocationPermission());
      } catch {}
    }
    if (typeof bridge.hasCalendarPermission === 'function') {
      try {
        calendarGranted = Boolean(bridge.hasCalendarPermission());
      } catch {}
    }
    if (typeof bridge.hasSensorsPermission === 'function') {
      try {
        sensorsGranted = Boolean(bridge.hasSensorsPermission());
      } catch {}
    }
    if (typeof bridge.hasNotificationPermission === 'function') {
      try {
        notifGranted = Boolean(bridge.hasNotificationPermission());
      } catch {}
    }

    return {
      isAndroidNative: true,
      camera: cameraGranted ? 'granted' : 'prompt',
      microphone: audioGranted ? 'granted' : 'prompt',
      storage: storageGranted || allFilesAccess ? 'granted' : 'prompt',
      allFilesAccess,
      phone: phoneGranted ? 'granted' : 'prompt',
      contacts: contactsGranted ? 'granted' : 'prompt',
      location: locationGranted ? 'granted' : 'prompt',
      calendar: calendarGranted ? 'granted' : 'prompt',
      sensors: sensorsGranted ? 'granted' : 'prompt',
      notifications: notifGranted ? 'granted' : 'prompt',
      storageMode: resolveStorageMode(rawStorageMode, allFilesAccess, sdkInt),
      sdkInt,
      storageSummary: readDeviceStorageSummary(),
    };
  }

  const hasMediaDevices =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function');
  const hasGeo = typeof navigator !== 'undefined' && Boolean(navigator.geolocation);

  return {
    isAndroidNative: false,
    camera: !hasMediaDevices ? 'unsupported' : storePerms.camera ? 'granted' : 'prompt',
    microphone: !hasMediaDevices ? 'unsupported' : storePerms.microphone ? 'granted' : 'prompt',
    storage: storePerms.storage ? 'granted' : 'prompt',
    allFilesAccess: false,
    phone: 'unsupported',
    contacts: 'unsupported',
    location: !hasGeo ? 'unsupported' : storePerms.location ? 'granted' : 'prompt',
    calendar: 'unsupported',
    sensors: storePerms.sensors ? 'granted' : 'prompt',
    notifications: readWebNotificationState(),
    storageMode: 'web_file_picker',
    sdkInt: null,
    storageSummary: null,
  };
}

function mapBrowserPermState(state?: PermissionState): PermissionGrantState {
  if (state === 'granted') return 'granted';
  if (state === 'denied') return 'denied';
  return 'prompt';
}

export async function refreshDevicePermissionsSnapshot(): Promise<DevicePermissionsSnapshot> {
  const base = readDevicePermissionsSnapshot();
  if (base.isAndroidNative) {
    syncDevicePermissionsToStore(base);
    return base;
  }

  const next: DevicePermissionsSnapshot = { ...base };
  const permsApi =
    typeof navigator !== 'undefined' && navigator.permissions && typeof navigator.permissions.query === 'function'
      ? navigator.permissions
      : null;

  if (permsApi) {
    const querySafe = async (name: string): Promise<PermissionGrantState | null> => {
      try {
        const res = await permsApi.query({ name: name as PermissionName });
        return mapBrowserPermState(res.state);
      } catch {
        return null;
      }
    };

    const [camQ, micQ, geoQ, notifQ] = await Promise.all([
      querySafe('camera'),
      querySafe('microphone'),
      querySafe('geolocation'),
      querySafe('notifications'),
    ]);

    if (camQ && next.camera !== 'unsupported') next.camera = camQ;
    if (micQ && next.microphone !== 'unsupported') next.microphone = micQ;
    if (geoQ && next.location !== 'unsupported') next.location = geoQ;
    if (notifQ && next.notifications !== 'unsupported') next.notifications = notifQ;
  }

  syncDevicePermissionsToStore(next);
  return next;
}

export function syncDevicePermissionsToStore(snapshot: DevicePermissionsSnapshot): void {
  const store = useAppStore.getState();
  const prev = store.permissionsState;
  const camBool = snapshot.camera === 'granted';
  const micBool = snapshot.microphone === 'granted';
  const storageBool = snapshot.storage === 'granted' || snapshot.allFilesAccess;
  const phoneBool = snapshot.phone === 'granted';
  const contactsBool = snapshot.contacts === 'granted';
  const locBool = snapshot.location === 'granted';
  const calendarBool = snapshot.calendar === 'granted';
  const sensorsBool = snapshot.sensors === 'granted';

  if (prev.camera !== camBool) store.setPermissionState('camera', camBool);
  if (prev.microphone !== micBool) store.setPermissionState('microphone', micBool);
  if (prev.storage !== storageBool) store.setPermissionState('storage', storageBool);
  if (prev.phone !== phoneBool) store.setPermissionState('phone', phoneBool);
  if (prev.contacts !== contactsBool) store.setPermissionState('contacts', contactsBool);
  if (prev.location !== locBool) store.setPermissionState('location', locBool);
  if (prev.calendar !== calendarBool) store.setPermissionState('calendar', calendarBool);
  if (prev.sensors !== sensorsBool) store.setPermissionState('sensors', sensorsBool);
}

export async function requestSingleDevicePermission(id: DevicePermissionId): Promise<{
  ok: boolean;
  snapshot: DevicePermissionsSnapshot;
}> {
  const bridge = getBridge();
  const isNative = isAndroidPermissionBridgeAvailable();

  if (isNative && bridge) {
    try {
      if (id === 'camera') {
        if (typeof bridge.requestCameraPermission === 'function') {
          bridge.requestCameraPermission();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      } else if (id === 'microphone') {
        if (typeof bridge.requestMicrophonePermission === 'function') {
          bridge.requestMicrophonePermission();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      } else if (id === 'storage') {
        if (typeof bridge.requestStoragePermission === 'function') {
          bridge.requestStoragePermission();
        } else if (typeof bridge.requestAllFilesAccess === 'function') {
          bridge.requestAllFilesAccess();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      } else if (id === 'phone') {
        if (typeof bridge.requestPhonePermission === 'function') {
          bridge.requestPhonePermission();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      } else if (id === 'contacts') {
        if (typeof bridge.requestContactsPermission === 'function') {
          bridge.requestContactsPermission();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      } else if (id === 'notifications') {
        if (typeof bridge.requestNotificationPermission === 'function') {
          bridge.requestNotificationPermission();
        } else if (typeof bridge.openNotificationSettings === 'function') {
          bridge.openNotificationSettings();
        }
      } else if (id === 'location') {
        if (typeof bridge.requestLocationPermission === 'function') {
          bridge.requestLocationPermission();
        }
      } else if (id === 'calendar') {
        if (typeof bridge.requestCalendarPermission === 'function') {
          bridge.requestCalendarPermission();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      } else if (id === 'sensors') {
        if (typeof bridge.requestSensorsPermission === 'function') {
          bridge.requestSensorsPermission();
        } else if (typeof bridge.requestOfficialPermissions === 'function') {
          bridge.requestOfficialPermissions();
        }
      }
    } catch {}
    const snapshot = readDevicePermissionsSnapshot();
    syncDevicePermissionsToStore(snapshot);
    return { ok: true, snapshot };
  }

  // Browser / PWA fallback using official Web APIs
  let ok = false;
  try {
    if (id === 'camera' && navigator.mediaDevices?.getUserMedia) {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach((t) => t.stop());
      useAppStore.getState().setPermissionState('camera', true);
      ok = true;
    } else if (id === 'microphone' && navigator.mediaDevices?.getUserMedia) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      useAppStore.getState().setPermissionState('microphone', true);
      ok = true;
    } else if (id === 'notifications' && typeof window !== 'undefined' && 'Notification' in window) {
      const res = await window.Notification.requestPermission();
      ok = res === 'granted';
    } else if (id === 'location' && navigator.geolocation) {
      ok = await new Promise<boolean>((resolve) => {
        navigator.geolocation.getCurrentPosition(
          () => {
            useAppStore.getState().setPermissionState('location', true);
            resolve(true);
          },
          () => resolve(false),
          { timeout: 8000 }
        );
      });
    } else if (id === 'storage') {
      useAppStore.getState().setPermissionState('storage', true);
      ok = true;
    }
  } catch {
    ok = false;
  }

  const snapshot = await refreshDevicePermissionsSnapshot();
  return { ok, snapshot };
}

export async function requestEssentialDevicePermissions(): Promise<DevicePermissionsSnapshot> {
  const bridge = getBridge();
  if (isAndroidPermissionBridgeAvailable() && bridge?.requestOfficialPermissions) {
    try {
      bridge.requestOfficialPermissions();
    } catch {}
    const snap = readDevicePermissionsSnapshot();
    syncDevicePermissionsToStore(snap);
    return snap;
  }

  await requestSingleDevicePermission('camera');
  await requestSingleDevicePermission('microphone');
  await requestSingleDevicePermission('notifications');
  return refreshDevicePermissionsSnapshot();
}

export function openDeviceAppSettings(): boolean {
  const bridge = getBridge();
  if (bridge && typeof bridge.openAppSettings === 'function') {
    try {
      return Boolean(bridge.openAppSettings());
    } catch {
      return false;
    }
  }
  return false;
}

export function openDeviceNotificationSettings(): boolean {
  const bridge = getBridge();
  if (bridge && typeof bridge.openNotificationSettings === 'function') {
    try {
      return Boolean(bridge.openNotificationSettings());
    } catch {
      return openDeviceAppSettings();
    }
  }
  return openDeviceAppSettings();
}

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let idx = 0;
  let val = bytes;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx += 1;
  }
  return `${val >= 10 || idx <= 1 ? val.toFixed(0) : val.toFixed(1)} ${units[idx]}`;
}
