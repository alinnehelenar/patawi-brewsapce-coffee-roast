import { Link } from 'react-router-dom';
import { Check, CheckCircle2, ReceiptText } from 'lucide-react';
import { ORDER_STAGES } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type { OrderStatus } from '../../types/roastery';
import { formatRupiah } from '../../utils/roasteryLogic';
import { OrderStatusBadge } from '../../components/common/StatusBadges';

const STAGE_DETAILS: Record<OrderStatus, { title: string; description: string }> = {
  Baru: {
    title: 'Pesanan Baru Diterima',
    description: 'Pesanan tercatat dan menunggu verifikasi roastery',
  },
  Diproses: {
    title: 'Sedang Diproses Roastery',
    description: 'Biji kopi ditimbang, digiling sesuai pesanan, dan dikemas segar',
  },
  'Siap Kirim/Ambil': {
    title: 'Siap Kirim / Siap Diambil',
    description: 'Pesanan siap diantar kurir in-house atau diambil di Pabuaran',
  },
  Selesai: {
    title: 'Pesanan Selesai',
    description: 'Pesanan telah diterima pelanggan dengan baik',
  },
};

export function OrderHistoryPage() {
  const { orders } = useRoastery();

  const latestOrder = orders[0] ?? null;

  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 space-y-4">
      <div>
        <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Riwayat Pesanan</h1>
        <p className="text-xs text-[#8A7468]">
          Pantau status pesanan yang tersimpan di perangkat ini secara langsung.
        </p>
      </div>

      {!latestOrder ? (
        <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F5EDE4] mx-auto flex items-center justify-center">
            <ReceiptText className="w-6 h-6 text-[#3E2723]" />
          </div>
          <div className="space-y-1">
            <h2 className="font-editorial text-lg font-bold text-[#3E2723]">Belum Ada Pesanan</h2>
            <p className="text-sm text-[#8A7468]">
              Pesanan yang Anda buat akan muncul di halaman ini beserta tahap prosesnya.
            </p>
          </div>
          <Link
            to="/katalog"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3E2723] text-[#FAF7F4] text-sm font-semibold"
          >
            Pesan Kopi Sekarang
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Card Konfirmasi Status Pesanan Terbaru (mirip Screenshot 2) */}
          <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE2D9]">
              <span className="text-xs font-bold tracking-wider uppercase text-[#3E2723]">
                RINGKASAN PESANAN TERBARU · {latestOrder.orderNumber}
              </span>
              <OrderStatusBadge status={latestOrder.status} />
            </div>

            <div className="py-2 text-center space-y-2.5 max-w-md mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#E6F4EE] text-[#0B6B43] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-editorial text-xl font-bold text-[#3E2723]">
                Pesanan Anda Tercatat
              </h2>
              <p className="text-xs sm:text-sm text-[#8A7468] leading-relaxed">
                Pesanan biji kopi {latestOrder.orderNumber} untuk{' '}
                <span className="font-semibold text-[#3E2723]">{latestOrder.customerName}</span>{' '}
                telah masuk ke sistem roastery Patawi Purwokerto.
              </p>
            </div>
          </section>

          {/* Vertical Timeline Card untuk Pesanan Terbaru */}
          {(() => {
            const activeIdx = ORDER_STAGES.indexOf(latestOrder.status);
            return (
              <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider uppercase text-[#3E2723]">
                    STATUS PESANAN REAL-TIME
                  </span>
                  <span className="text-xs font-semibold text-[#3E2723] tabular-nums">
                    Tahap {activeIdx + 1} dari {ORDER_STAGES.length}
                  </span>
                </div>

                <div className="relative space-y-0">
                  {ORDER_STAGES.map((stage, idx) => {
                    const isCompleted =
                      idx < activeIdx ||
                      (idx === activeIdx && latestOrder.status === 'Selesai');
                    const isCurrent = idx === activeIdx && latestOrder.status !== 'Selesai';
                    const isLast = idx === ORDER_STAGES.length - 1;
                    const meta = STAGE_DETAILS[stage];

                    return (
                      <div key={stage} className="relative flex items-start gap-3.5 pb-5 last:pb-0">
                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${
                              idx < activeIdx ? 'bg-[#3E2723]' : 'bg-[#EAE2D9]'
                            }`}
                          />
                        )}

                        <div
                          className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isCompleted
                              ? 'bg-[#3E2723] text-[#FAF7F4]'
                              : isCurrent
                                ? 'bg-[#3E2723] text-[#FAF7F4] ring-4 ring-[#F5EDE4]'
                                : 'bg-[#F5EDE4] text-[#8A7468]'
                          }`}
                        >
                          {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                        </div>

                        <div className="flex-1 min-w-0 pt-0.5 flex items-start justify-between gap-2">
                          <div>
                            <p
                              className={`text-sm font-bold ${
                                isCompleted || isCurrent ? 'text-[#3E2723]' : 'text-[#8A7468]'
                              }`}
                            >
                              {meta.title}
                            </p>
                            <p className="text-xs text-[#8A7468] mt-0.5">{meta.description}</p>
                          </div>

                          {isCompleted && (
                            <span className="text-[11px] font-bold text-[#0B6B43] shrink-0">
                              Selesai
                            </span>
                          )}
                          {isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-md bg-[#F5EDE4] border border-[#D99B52]/40 text-[#9C5C24] text-[10px] font-bold tracking-wider uppercase shrink-0">
                              AKTIF
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* Daftar Seluruh Pesanan */}
          <div className="space-y-3">
            {orders.map((order) => (
              <article
                key={order.id}
                className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#3E2723] tabular-nums">
                        {order.orderNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#F5EDE4] text-[#3E2723] text-[11px] font-medium">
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

                {/* Item List */}
                <div className="divide-y divide-[#EAE2D9] border-y border-[#EAE2D9] py-1">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${order.id}-${idx}`}
                      className="py-2 flex items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#3E2723]">
                          {item.productName} ({item.size} gr)
                        </p>
                        <p className="text-xs text-[#8A7468]">
                          {item.grind} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold text-[#3E2723] tabular-nums">
                        {formatRupiah(item.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A7468]">
                  <span>
                    {order.fulfillmentMethod === 'kurir'
                      ? `Kurir In-House${order.courierBatch ? ` (${order.courierBatch})` : ''} · ${order.customerAddress}`
                      : 'Ambil di Roastery Pabuaran'}
                  </span>
                  <span className="text-base font-bold text-[#3E2723] tabular-nums">
                    {formatRupiah(order.totalAmount)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
