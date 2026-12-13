import { useEffect, useState } from 'react';
import { X, LogOut, RefreshCw } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  cancelPendingOrderCustomer,
  fetchOrdersForUserOrAdmin,
  isOwnerAdmin,
  signInWithGoogle,
  signOutUser,
  updateOrderStatusAdmin,
} from '../lib/firebase';
import { SITE_CONTENT } from '../config/siteContent';
import type { BookingOrder, OrderStatus } from '../types/booking';

interface OrderDeskModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  authReady: boolean;
  orders: BookingOrder[];
  onOrdersLoaded: (orders: BookingOrder[]) => void;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending Review',
  confirmed: 'Confirmed',
  dispatched: 'Troupe Dispatched',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function OrderDeskModal({
  open,
  onClose,
  user,
  authReady,
  orders,
  onOrdersLoaded,
}: OrderDeskModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);

  const adminMode = isOwnerAdmin(user);

  async function loadOrders(activeUser: User) {
    setLoading(true);
    setError('');
    try {
      const list = await fetchOrdersForUserOrAdmin(activeUser);
      onOrdersLoaded(list);
    } catch {
      setError('Could not load booking orders. Please verify permissions and retry.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open && authReady && user) {
      loadOrders(user);
    }
  }, [open, authReady, user?.uid]);

  if (!open) return null;

  async function handleSignIn() {
    setError('');
    try {
      const signedIn = await signInWithGoogle();
      await loadOrders(signedIn);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setError('Unable to sign in right now. Please try again.');
      }
    }
  }

  async function handleAdminStatusChange(order: BookingOrder, nextStatus: OrderStatus) {
    setBusyOrderId(order.id);
    setError('');
    try {
      await updateOrderStatusAdmin(order.id, nextStatus, order.notes || '');
      if (user) await loadOrders(user);
    } catch {
      setError('Failed to update order status.');
    } finally {
      setBusyOrderId(null);
    }
  }

  async function handleCustomerCancel(orderId: string) {
    setBusyOrderId(orderId);
    setError('');
    try {
      await cancelPendingOrderCustomer(orderId);
      if (user) await loadOrders(user);
    } catch {
      setError('Only pending orders can be cancelled.');
    } finally {
      setBusyOrderId(null);
    }
  }

  const visibleOrders =
    statusFilter === 'all' ? orders : orders.filter((o) => o.status === statusFilter);

  const activeCount = orders.filter((o) => o.status !== 'cancelled').length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-desk-title"
    >
      <div className="bg-[#F6F7F5] border border-[#DCE0DC] rounded-lg w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden text-[#141917]">
        {/* Modal Header */}
        <div className="bg-white border-b border-[#DCE0DC] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0E3B2E]">
              {adminMode ? 'Business Owner Order Desk' : 'Customer Booking Tracker'}
            </p>
            <h2
              id="order-desk-title"
              className="font-display text-2xl font-semibold text-[#141917]"
            >
              {adminMode ? 'Incoming SONAY B SPY Band & Baja Orders' : 'Your Booking Inquiries'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => loadOrders(user)}
                disabled={loading}
                aria-label="Refresh orders"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#DCE0DC] rounded-md bg-white text-[#141917] hover:border-[#0E3B2E] cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Order Desk"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#DCE0DC] rounded-md bg-white text-[#141917] hover:border-[#0E3B2E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {!user ? (
            <div className="bg-white border border-[#DCE0DC] rounded-lg p-8 text-center max-w-md mx-auto my-8">
              <h3 className="font-display text-2xl font-semibold text-[#141917] mb-2">
                Sign in to View Saved Orders
              </h3>
              <p className="text-sm text-[#4A5450] leading-relaxed mb-6">
                Sign in with Google to track saved online orders or manage incoming bookings as the business owner.
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                className="px-6 py-2.5 text-sm font-semibold bg-[#0E3B2E] text-white rounded-md hover:bg-[#0A2B21] transition-colors cursor-pointer"
              >
                Continue with Google
              </button>
            </div>
          ) : (
            <>
              {/* Account summary bar */}
              <div className="bg-white border border-[#DCE0DC] rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#4A5450]">
                  Signed in as <strong className="text-[#141917]">{user.email}</strong>
                  {adminMode && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#0E3B2E] font-semibold">Owner Access</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-xs text-[#4A5450] tabular-nums">
                    Active Orders:{' '}
                    <strong className="text-[#141917]">{activeCount}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={signOutUser}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5450] hover:text-[#141917] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'pending', 'confirmed', 'dispatched', 'completed', 'cancelled'] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                        statusFilter === st
                          ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                          : 'bg-white text-[#4A5450] border-[#DCE0DC] hover:border-[#0E3B2E]'
                      }`}
                    >
                      {st === 'all' ? 'All Orders' : STATUS_LABELS[st]}
                    </button>
                  )
                )}
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              {loading ? (
                <div className="py-12 text-center text-sm text-[#4A5450]">
                  Loading booking orders...
                </div>
              ) : visibleOrders.length === 0 ? (
                <div className="bg-white border border-[#DCE0DC] rounded-lg p-10 text-center">
                  <p className="font-display text-2xl font-semibold text-[#141917] mb-2">
                    No matching saved orders yet
                  </p>
                  <p className="text-sm text-[#4A5450] mb-5">
                    Submit a Get Call inquiry from the form to send details via WhatsApp or save it here.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 text-sm font-semibold bg-[#0E3B2E] text-white rounded-md hover:bg-[#0A2B21] cursor-pointer"
                  >
                    Create New Inquiry
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleOrders.map((order) => (
                    <article
                      key={order.id}
                      className="bg-white border border-[#DCE0DC] rounded-lg p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#4A5450] tabular-nums">
                            {order.orderCode} <span aria-hidden="true">·</span>{' '}
                            {order.ensembleTier === 'band' ? 'Band Only' : 'Baja Only'}{' '}
                            <span aria-hidden="true">·</span> Event Date:{' '}
                            <strong className="text-[#141917]">{order.eventDate}</strong>
                          </p>
                          <h3 className="font-display text-2xl font-semibold text-[#141917] mt-0.5">
                            {order.packageName}
                          </h3>
                          <p className="text-xs text-[#4A5450] mt-1">
                            {order.customerName} <span aria-hidden="true">·</span>{' '}
                            <span className="tabular-nums">{order.customerPhone}</span>{' '}
                            <span aria-hidden="true">·</span> {order.city} ({order.venueAddress})
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold text-[#141917]">
                            {order.pricingBasis || SITE_CONTENT.pricingBasisLabel}
                          </p>
                          <p className="text-xs font-semibold text-[#0E3B2E] mt-1">
                            {STATUS_LABELS[order.status]}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#DCE0DC] flex flex-wrap items-center justify-between gap-4 text-xs text-[#4A5450]">
                        <div className="tabular-nums">
                          {order.eventType} <span aria-hidden="true">·</span>{' '}
                          {order.musicianCount} Artists <span aria-hidden="true">·</span>{' '}
                          {order.durationHours} hrs
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {adminMode ? (
                            (['pending', 'confirmed', 'dispatched', 'completed', 'cancelled'] as const).map(
                              (st) => (
                                <button
                                  key={st}
                                  type="button"
                                  disabled={busyOrderId === order.id || order.status === st}
                                  onClick={() => handleAdminStatusChange(order, st)}
                                  className={`px-2.5 py-1 text-xs font-semibold rounded border transition-colors cursor-pointer disabled:opacity-50 ${
                                    order.status === st
                                      ? 'bg-[#0E3B2E] text-white border-[#0E3B2E]'
                                      : 'bg-[#F6F7F5] text-[#141917] border-[#DCE0DC] hover:border-[#0E3B2E]'
                                  }`}
                                >
                                  {STATUS_LABELS[st]}
                                </button>
                              )
                            )
                          ) : (
                            order.status === 'pending' && (
                              <button
                                type="button"
                                disabled={busyOrderId === order.id}
                                onClick={() => handleCustomerCancel(order.id)}
                                className="px-3 py-1.5 text-xs font-semibold text-red-700 border border-red-200 rounded hover:bg-red-50 cursor-pointer disabled:opacity-50"
                              >
                                Cancel Pending Request
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
