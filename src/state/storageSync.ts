export const STORAGE_KEYS = {
  PRODUCTS: 'patawi_roastery_products_v1',
  STORE_OPEN: 'patawi_roastery_store_open_v1',
  ORDERS: 'patawi_roastery_orders_v1',
  CART: 'patawi_roastery_cart_v1',
  MEMBERS: 'patawi_roastery_members_v1',
  MEMBER_SESSION: 'patawi_roastery_member_session_v1',
  ADMIN_SESSION: 'patawi_roastery_admin_session_v1',
  FAVORITES: 'patawi_roastery_favorites_v1',
} as const;

export function readFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export function createSyncChannel(onMessage: (key: string) => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key) {
      onMessage(event.key);
    }
  };
  window.addEventListener('storage', handleStorage);

  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    channel = new BroadcastChannel('patawi_roastery_sync');
    channel.onmessage = (event) => {
      if (typeof event.data === 'string') {
        onMessage(event.data);
      }
    };
  }

  return () => {
    window.removeEventListener('storage', handleStorage);
    channel?.close();
  };
}

export function broadcastKeyUpdate(key: string): void {
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const channel = new BroadcastChannel('patawi_roastery_sync');
      channel.postMessage(key);
      channel.close();
    } catch {
      // ignore broadcast errors
    }
  }
}
