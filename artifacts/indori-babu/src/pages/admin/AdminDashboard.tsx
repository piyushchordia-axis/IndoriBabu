import { useGetAdminStats } from "@workspace/api-client-react";
import { AdminLayout } from "./AdminLayout";
import { IndianRupee, Map, PackageCheck, MessageCircle, TrendingUp } from "lucide-react";
import { format } from "date-fns";

export function AdminDashboard() {
  const { data: stats, isLoading } = useGetAdminStats();

  if (isLoading) return <AdminLayout><div className="animate-pulse flex gap-4"><div className="h-32 w-1/4 bg-gray-200 rounded-2xl"/><div className="h-32 w-1/4 bg-gray-200 rounded-2xl"/></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-black text-3xl text-gray-900 mb-2">Overview</h1>
        <p className="text-gray-500 font-medium">Business metrics and recent activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Revenue", val: `₹${stats?.totalRevenue?.toLocaleString()}`, icon: IndianRupee, color: "text-green-600", bg: "bg-green-50", border: "border-green-100" },
          { label: "Total Bookings", val: stats?.totalBookings, icon: PackageCheck, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
          { label: "Active Tours", val: stats?.activeTours, icon: Map, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100" },
          { label: "Pending Enquiries", val: stats?.pendingEnquiries, icon: MessageCircle, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100" },
        ].map((s, i) => (
          <div key={i} className={`bg-white rounded-3xl p-6 border shadow-sm ${s.border} hover:shadow-md transition-shadow`}>
            <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center mb-4`}>
              <s.icon size={24} className={s.color} />
            </div>
            <div className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="font-black text-3xl text-gray-900 font-display">{s.val}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-black text-xl text-gray-900 flex items-center gap-2"><TrendingUp className="text-gray-400"/> Recent Bookings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-4">ID / Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Tour</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stats?.recentBookings?.map(b => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-mono font-bold text-gray-900">#{b.id}</div>
                    <div className="text-gray-500 mt-1">{b.bookedOn ? format(new Date(b.bookedOn), 'MMM dd, yyyy') : '-'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{b.userName}</div>
                    <div className="text-gray-500 mt-1">{b.userPhone}</div>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-700">{b.tourTitle}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="font-black text-gray-900">₹{b.totalAmount.toLocaleString()}</div>
                    <div className="text-xs text-green-600 font-bold mt-1">{b.paymentType}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                      b.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      b.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
