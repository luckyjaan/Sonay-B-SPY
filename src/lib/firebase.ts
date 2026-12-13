import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  EVENT_PRICING_LABEL,
  OWNER_ADMIN_EMAIL,
  type BookingOrder,
  type OrderStatus,
} from '../types/booking';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

export function isOwnerAdmin(user: User | null): boolean {
  return Boolean(user?.email && user.emailVerified && user.email === OWNER_ADMIN_EMAIL);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export type NewOrderPayload = Omit<
  BookingOrder,
  'id' | 'orderCode' | 'customerUid' | 'status' | 'pricingBasis' | 'createdAt' | 'updatedAt'
>;

export async function createBookingOrder(
  user: User,
  payload: NewOrderPayload
): Promise<BookingOrder> {
  const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
  const orderId = `ord_${Date.now()}_${randomSuffix.toLowerCase()}`;
  const orderCode = `SPY-${String(Date.now()).slice(-4)}-${randomSuffix}`;
  const path = `orders/${orderId}`;

  const docData = {
    orderCode,
    customerUid: user.uid,
    customerName: payload.customerName.trim().slice(0, 80),
    customerEmail: payload.customerEmail.trim().slice(0, 120),
    customerPhone: payload.customerPhone.trim().slice(0, 20),
    city: payload.city.trim().slice(0, 60),
    venueAddress: payload.venueAddress.trim().slice(0, 200),
    eventType: payload.eventType,
    ensembleTier: payload.ensembleTier,
    packageName: payload.packageName.trim().slice(0, 80),
    musicianCount: Math.trunc(payload.musicianCount),
    durationHours: Math.trunc(payload.durationHours),
    eventDate: payload.eventDate,
    addOns: payload.addOns.slice(0, 6),
    pricingBasis: EVENT_PRICING_LABEL,
    notes: payload.notes.trim().slice(0, 500),
    status: 'pending' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'orders', orderId), docData);
    return {
      id: orderId,
      ...docData,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchOrdersForUserOrAdmin(user: User): Promise<BookingOrder[]> {
  const path = 'orders';
  try {
    const ordersRef = collection(db, path);
    const q = isOwnerAdmin(user)
      ? query(ordersRef, orderBy('createdAt', 'desc'), limit(50))
      : query(ordersRef, where('customerUid', '==', user.uid), limit(25));

    const snap = await getDocs(q);
    const results = snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<BookingOrder, 'id'>),
    }));

    return results.sort((a, b) => {
      const aDate = a.eventDate || '';
      const bDate = b.eventDate || '';
      return bDate.localeCompare(aDate);
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateOrderStatusAdmin(
  orderId: string,
  status: OrderStatus,
  notes: string
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status,
      notes: notes.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function cancelPendingOrderCustomer(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
