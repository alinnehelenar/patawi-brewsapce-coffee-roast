import type { OrderStatus } from '../../types/roastery';
import { getStockLevel } from '../../utils/roasteryLogic';

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    Baru: 'bg-[#FDECEA] text-[#B3261E] border-[#F6C8C4]',
    Diproses: 'bg-[#FFF4D6] text-[#8A5A00] border-[#F3DC9B]',
    'Siap Kirim/Ambil': 'bg-[#E8F1FC] text-[#1B4F8A] border-[#C5DCF6]',
    Selesai: 'bg-[#E6F4EE] text-[#0B6B43] border-[#BCE3D1]',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function StockStatusBadge({ stock }: { stock: number }) {
  const level = getStockLevel(stock);
  const style =
    level === 'Aman'
      ? 'bg-[#E6F4EE] text-[#0B6B43] border-[#BCE3D1]'
      : level === 'Menipis'
        ? 'bg-[#FFF4D6] text-[#8A5A00] border-[#F3DC9B]'
        : 'bg-[#FDECEA] text-[#B3261E] border-[#F6C8C4]';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-lg border text-xs font-medium whitespace-nowrap tabular-nums ${style}`}
    >
      {level} ({stock})
    </span>
  );
}
