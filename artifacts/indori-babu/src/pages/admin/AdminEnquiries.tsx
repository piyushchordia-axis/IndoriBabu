import { useGetEnquiries, useUpdateEnquiryStatus } from "@workspace/api-client-react";
import { AdminLayout } from "./AdminLayout";
import { MessageCircle, Phone } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const STATUS_COLORS: Record<string, string> = {
  open: "bg-teal-100 text-teal-700",
  in_progress: "bg-amber-100 text-amber-700",
  closed: "bg-gray-100 text-gray-600",
};

export function AdminEnquiries() {
  const { data: enquiries, refetch } = useGetEnquiries();
  const { mutateAsync: updateStatus } = useUpdateEnquiryStatus();

  const handleStatusChange = async (id: number, status: string) => {
    await updateStatus({ id, data: { status: status as any } });
    refetch();
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-black text-3xl text-gray-900 mb-1">Enquiries</h1>
        <p className="text-gray-500">{enquiries?.length || 0} total enquiries</p>
      </div>

      <div className="space-y-4">
        {enquiries?.map(enq => (
          <div key={enq.id} className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className="flex justify-between items-start gap-4 mb-3">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{enq.name}</p>
                  <a href={`tel:${enq.phone}`} className="text-sm text-orange-500 font-medium flex items-center gap-1 hover:underline">
                    <Phone size={12} /> {enq.phone}
                  </a>
                </div>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_COLORS[enq.status] || STATUS_COLORS.open}`}>
                {enq.status === "in_progress" ? "In Progress" : enq.status === "open" ? "Open" : "Closed"}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
              {enq.destination && <div><span className="text-gray-500 text-xs">Destination</span><p className="font-semibold">{enq.destination}</p></div>}
              {enq.travelDate && <div><span className="text-gray-500 text-xs">Travel Date</span><p className="font-semibold">{enq.travelDate}</p></div>}
              {enq.groupSize && <div><span className="text-gray-500 text-xs">Group Size</span><p className="font-semibold">{enq.groupSize} persons</p></div>}
              {enq.budget && <div><span className="text-gray-500 text-xs">Budget</span><p className="font-semibold">{enq.budget}</p></div>}
            </div>

            {enq.message && (
              <p className="text-gray-600 text-sm bg-gray-50 rounded-xl p-3 mb-3 italic">"{enq.message}"</p>
            )}

            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-xs">
                {enq.createdAt ? formatDistanceToNow(new Date(enq.createdAt), { addSuffix: true }) : "recently"}
              </p>
              <div className="flex gap-2">
                {enq.status === "open" && (
                  <button onClick={() => handleStatusChange(enq.id, "in_progress")} className="text-xs bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg font-bold hover:bg-amber-200 transition-colors">
                    Start Processing
                  </button>
                )}
                {enq.status === "in_progress" && (
                  <button onClick={() => handleStatusChange(enq.id, "closed")} className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg font-bold hover:bg-gray-200 transition-colors">
                    Mark Closed
                  </button>
                )}
                {enq.status === "closed" && (
                  <button onClick={() => handleStatusChange(enq.id, "open")} className="text-xs bg-teal-100 text-teal-700 px-3 py-1.5 rounded-lg font-bold hover:bg-teal-200 transition-colors">
                    Reopen
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
        {(!enquiries || enquiries.length === 0) && (
          <div className="text-center py-12 text-gray-400">
            <MessageCircle size={32} className="mx-auto mb-3 opacity-40" />
            <p className="font-medium">No enquiries yet</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
