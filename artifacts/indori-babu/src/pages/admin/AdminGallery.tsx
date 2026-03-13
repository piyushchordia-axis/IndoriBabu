import { useState } from "react";
import { useGetGallery, useCreateGalleryItem, useDeleteGalleryItem } from "@workspace/api-client-react";
import { AdminLayout } from "./AdminLayout";
import { Plus, Trash2, Image } from "lucide-react";

export function AdminGallery() {
  const { data: gallery, refetch } = useGetGallery();
  const { mutateAsync: createItem } = useCreateGalleryItem();
  const { mutateAsync: deleteItem } = useDeleteGalleryItem();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ tourLabel: "", caption: "", imageUrl: "", gradient: ["#00B894", "#15A85B"] });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createItem({ data: { tourLabel: form.tourLabel, caption: form.caption, imageUrl: form.imageUrl || undefined, gradient: form.gradient } });
    setForm({ tourLabel: "", caption: "", imageUrl: "", gradient: ["#00B894", "#15A85B"] });
    setShowForm(false);
    refetch();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this gallery item?")) return;
    await deleteItem({ id });
    refetch();
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-black text-3xl text-gray-900 mb-1">Gallery</h1>
          <p className="text-gray-500">{gallery?.length || 0} photos</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-orange-600 transition-colors">
          <Plus size={18} /> Add Photo
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-lg mb-4">Add Gallery Photo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Tour Label *</label>
              <input value={form.tourLabel} onChange={e => setForm({...form, tourLabel: e.target.value})} required
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm" placeholder="e.g. हिमाचल 2025" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Caption *</label>
              <input value={form.caption} onChange={e => setForm({...form, caption: e.target.value})} required
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm" placeholder="Photo caption" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Image URL (optional)</label>
              <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm" placeholder="https://..." />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-orange-500 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-orange-600">Add Photo</button>
            <button type="button" onClick={() => setShowForm(false)} className="border border-gray-300 px-6 py-2 rounded-xl font-bold text-sm hover:bg-gray-50">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery?.map(item => (
          <div key={item.id} className="group relative rounded-2xl overflow-hidden" style={{ background: `linear-gradient(135deg, ${item.gradient?.[0] || '#888'}, ${item.gradient?.[1] || '#555'})`, aspectRatio: "1" }}>
            {item.imageUrl ? (
              <img src={item.imageUrl} alt={item.caption} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <Image size={32} color="rgba(255,255,255,0.5)" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent p-3 flex flex-col justify-end">
              <p className="text-white text-xs font-semibold leading-tight">{item.caption}</p>
              <p className="text-white/70 text-[10px] mt-0.5">{item.tourLabel}</p>
            </div>
            <button onClick={() => handleDelete(item.id)} className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
