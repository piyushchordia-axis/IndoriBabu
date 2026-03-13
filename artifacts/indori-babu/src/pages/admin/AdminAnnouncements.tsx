import { useState } from "react";
import { useGetAnnouncements, useCreateAnnouncement, useDeleteAnnouncement } from "@workspace/api-client-react";
import { AdminLayout } from "./AdminLayout";
import { Plus, Trash2, Bell, AlertTriangle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export function AdminAnnouncements() {
  const { data: announcements, refetch } = useGetAnnouncements();
  const { mutateAsync: createAnnouncement } = useCreateAnnouncement();
  const { mutateAsync: deleteAnnouncement } = useDeleteAnnouncement();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", urgent: false, colorTheme: "orange" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createAnnouncement({ data: { title: form.title, body: form.body, urgent: form.urgent, colorTheme: form.colorTheme } });
    setForm({ title: "", body: "", urgent: false, colorTheme: "orange" });
    setShowForm(false);
    refetch();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this announcement?")) return;
    await deleteAnnouncement({ id });
    refetch();
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-black text-3xl text-gray-900 mb-1">Announcements</h1>
          <p className="text-gray-500">{announcements?.length || 0} published</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-orange-600 transition-colors">
          <Plus size={18} /> New Announcement
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">Compose Announcement</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Title *</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm" placeholder="Announcement title" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Message *</label>
              <textarea value={form.body} onChange={e => setForm({...form, body: e.target.value})} required rows={3}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm resize-none" placeholder="Announcement details..." />
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.urgent} onChange={e => setForm({...form, urgent: e.target.checked})} className="w-4 h-4 accent-orange-500" />
                <span className="text-sm font-semibold text-gray-700">Mark as Urgent</span>
              </label>
              <select value={form.colorTheme} onChange={e => setForm({...form, colorTheme: e.target.value})}
                className="border border-gray-300 rounded-xl px-3 py-2 text-sm">
                <option value="orange">Orange</option>
                <option value="green">Green</option>
                <option value="blue">Blue</option>
                <option value="purple">Purple</option>
                <option value="amber">Amber</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-orange-500 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-orange-600">Publish</button>
            <button type="button" onClick={() => setShowForm(false)} className="border border-gray-300 px-6 py-2 rounded-xl font-bold text-sm hover:bg-gray-50">Cancel</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {announcements?.map(ann => (
          <div key={ann.id} className={`bg-white rounded-2xl border p-5 flex justify-between items-start gap-4 ${ann.urgent ? 'border-orange-200 bg-orange-50/30' : 'border-gray-200'}`}>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                {ann.urgent ? <AlertTriangle size={20} className="text-orange-500" /> : <Bell size={20} className="text-orange-500" />}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-gray-900 text-sm">{ann.title}</span>
                  {ann.urgent && <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">URGENT</span>}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{ann.body}</p>
                <p className="text-gray-400 text-xs mt-2">
                  {ann.createdAt ? formatDistanceToNow(new Date(ann.createdAt), { addSuffix: true }) : "recently"}
                </p>
              </div>
            </div>
            <button onClick={() => handleDelete(ann.id)} className="text-red-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {(!announcements || announcements.length === 0) && (
          <div className="text-center py-12 text-gray-400">
            <Bell size={32} className="mx-auto mb-3 opacity-40" />
            <p className="font-medium">No announcements yet</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
