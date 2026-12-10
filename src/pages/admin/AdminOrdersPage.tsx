import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import { ORDER_STAGES } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type { OrderStatus } from '../../types/roastery';
import {
  buildWhatsappOrderLink,
  formatRupiah,
  getNextOrderStatus,
} from '../../utils/roasteryLogic';
import { OrderStatusBadge } from '../../components/common/StatusBadges';

export function AdminOrdersPage() {
  const { orders, advanceOrderStatus } = useRoastery();
  const [filterStatus, setFilterStatus] = useState<'Semua' | OrderStatus>('Semua');

  const filteredOrders = useMemo(() => {
    if (filterStatus === 'Semua') return orders;
    return orders.filter((o) => o.status === filterStatus);
  }, [orders, filterStatus]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Pesanan Masuk</h1>
        <span className="text-xs font-medium text-[#8A7468] tabular-nums">
          Total {orders.length} pesanan
        </span>
      </div>

      {/* Status Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(['Semua', ...ORDER_STAGES] as const).map((status) => {
          const active = filterStatus === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'bg-[#3E2723] text-[#FAF7F4]'
                  : 'bg-white border border-[#EAE2D9] text-[#3E2723] hover:bg-[#F5EDE4]'
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-8 text-center space-y-1.5">
          <p className="font-editorial text-lg font-bold text-[#3E2723]">Belum Ada Pesanan</p>
          <p className="text-sm text-[#8A7468]">
            Pesanan pelanggan yang masuk pada kategori ini akan tampil di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredOrders.map((order) => {
            const nextStatus = getNextOrderStatus(order.status);
            return (
              <article
                key={order.id}
                className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 space-y-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#3E2723] tabular-nums">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold ${
                          order.isMemberOrder
                            ? 'bg-[#F5EDE4] text-[#3E2723] border border-[#D99B52]/40'
                            : 'bg-[#FAF7F4] text-[#8A7468] border border-[#EAE2D9]'
                        }`}
                      >
                        {order.isMemberOrder ? 'Member' : 'Non-Member'}
                      </span>
                    </div>
                    <p className="text-xs text-[#8A7468] mt-0.5">
                      {new Date(order.createdAt).toLocaleString('id-ID', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                {/* Detail Pembeli */}
                <div className="rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] p-3 text-xs space-y-1">
                  <p className="font-semibold text-[#3E2723]">
                    {order.customerName} <span aria-hidden="true">·</span>{' '}
                    <span className="tabular-nums">{order.customerPhone}</span>
                  </p>
                  <p className="text-[#8A7468]">
                    Metode:{' '}
                    <span className="font-medium text-[#3E2723]">
                      {order.fulfillmentMethod === 'kurir'
                        ? `Kurir In-House (≤ 5 km)${order.courierBatch ? ` · ${order.courierBatch}` : ''}`
                        : 'Ambil di Roastery'}
                    </span>
                  </p>
                  {order.customerAddress && (
                    <p className="text-[#8A7468]">
                      Alamat: {order.customerAddress}
                      {order.city ? `, ${order.city}` : ''}
                      {order.postalCode ? ` ${order.postalCode}` : ''}
                    </p>
                  )}
                  {order.notes && <p className="text-[#8A7468]">Catatan: {order.notes}</p>}
                </div>

                {/* Daftar Item */}
                <div className="divide-y divide-[#EAE2D9] border-y border-[#EAE2D9]">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${order.id}-item-${idx}`}
                      className="py-2 flex items-center justify-between gap-2 text-xs sm:text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#3E2723]">
                          {item.productName} ({item.size} gr)
                        </p>
                        <p className="text-xs text-[#8A7468]">
                          {item.grind} × {item.quantity} ({formatRupiah(item.unitPrice)})
                        </p>
                      </div>
                      <span className="font-bold text-[#3E2723] tabular-nums">
                        {formatRupiah(item.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div>
                    <p className="text-[11px] text-[#8A7468]">Total Pesanan</p>
                    <p className="text-lg font-bold text-[#3E2723] tabular-nums">
                      {formatRupiah(order.totalAmount)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsappOrderLink(order)}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5EDE4] hover:bg-[#EAE2D9] text-[#3E2723] text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#0B6B43]" />
                      <span>WhatsApp Pembeli</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    {nextStatus && (
                      <button
                        type="button"
                        onClick={() => advanceOrderStatus(order.id)}
                        className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4] text-xs font-semibold cursor-pointer transition-colors"
                      >
                        <span>Lanjut: {nextStatus}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D99B52]" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
