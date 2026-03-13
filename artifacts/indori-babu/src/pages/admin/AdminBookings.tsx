import { useGetBookings, useUpdateBookingStatus } from "@workspace/api-client-react";
import { AdminLayout } from "./AdminLayout";
import { Package, Phone, CheckCircle, XCircle, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const STATUS_STYLE: Record<string, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-amber-100 text-amber-700" },
  confirmed: { label: "Confirmed", className: "bg-green-100 text-green-700" },
  cancelled: { label: "Cancelled", className: "bg-red-100 text-red-600" },
};

const PAYMENT_STYLE: Record<string, { label: string; className: string }> = {
  advance_paid: { label: "Advance Paid", className: "bg-cyan-100 text-cyan-700" },
  fully_paid: { label: "Fully Paid", className: "bg-green-100 text-green-700" },
};

export function AdminBookings() {
  const { data: bookings, refetch } = useGetBookings();
  const { mutateAsync: updateStatus } = useUpdateBookingStatus();

  const handleStatus = async (id: number, status: "pending" | "confirmed" | "cancelled") => {
    await updateStatus({ id, data: { status } });
    refetch();
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-black text-3xl text-gray-900 mb-1">All Bookings</h1>
        <p className="text-gray-500">{bookings?.length || 0} total bookings</p>
      </div>

      <div className="space-y-4">
        {bookings?.map(b => (
          <div key={b.id} className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex justify-between items-start gap-4 mb-3">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                  <Package size={20} className="text-orange-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{b.bookingRef}</p>
                  <p className="text-sm text-gray-500">{b.tourTitle || `Tour #${b.tourId}`}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${STATUS_STYLE[b.status]?.className}`}>
                  {STATUS_STYLE[b.status]?.label}
                </span>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${PAYMENT_STYLE[b.paymentStatus || ""]?.className || "bg-gray-100 text-gray-600"}`}>
                  {PAYMENT_STYLE[b.paymentStatus || ""]?.label || b.paymentStatus}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
              <div>
                <span className="text-gray-500 text-xs">Customer</span>
                <p className="font-semibold">{b.userName || `User #${b.userId}`}</p>
                {b.userPhone && (
                  <a href={`tel:${b.userPhone}`} className="text-xs text-orange-500 flex items-center gap-1 hover:underline">
                    <Phone size={10}/> {b.userPhone}
                  </a>
                )}
              </div>
              <div>
                <span className="text-gray-500 text-xs">Members</span>
                <p className="font-semibold">{b.members} persons</p>
              </div>
              <div>
                <span className="text-gray-500 text-xs">Total Amount</span>
                <p className="font-semibold">₹{Number(b.totalAmount).toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500 text-xs">Paid Amount</span>
                <p className="font-semibold text-green-700">₹{Number(b.paidAmount).toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-xs">
                Departure: {b.departureDate} &nbsp;•&nbsp;
                Booked {b.bookedOn ? formatDistanceToNow(new Date(b.bookedOn), { addSuffix: true }) : "recently"}
              </p>
              <div className="flex gap-2">
                {b.status === "pending" && (
                  <>
                    <button onClick={() => handleStatus(b.id, "confirmed")} className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg font-bold hover:bg-green-200 transition-colors">
                      <CheckCircle size={12}/> Confirm
                    </button>
                    <button onClick={() => handleStatus(b.id, "cancelled")} className="flex items-center gap-1 text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-lg font-bold hover:bg-red-200 transition-colors">
                      <XCircle size={12}/> Cancel
                    </button>
                  </>
                )}
                {b.status === "confirmed" && (
                  <button onClick={() => handleStatus(b.id, "cancelled")} className="flex items-center gap-1 text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-lg font-bold hover:bg-red-200 transition-colors">
                    <XCircle size={12}/> Cancel
                  </button>
                )}
                {b.status === "cancelled" && (
                  <button onClick={() => handleStatus(b.id, "pending")} className="flex items-center gap-1 text-xs bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg font-bold hover:bg-amber-200 transition-colors">
                    <Clock size={12}/> Restore
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
        {(!bookings || bookings.length === 0) && (
          <div className="text-center py-12 text-gray-400">
            <Package size={32} className="mx-auto mb-3 opacity-40" />
            <p className="font-medium">No bookings yet</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
