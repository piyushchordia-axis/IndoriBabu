import { useState } from "react";
import { useGetTours, useCreateTour, useDeleteTour } from "@workspace/api-client-react";
import { AdminLayout } from "./AdminLayout";
import { Plus, Edit2, Trash2, MapPin, Users } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetToursQueryKey } from "@workspace/api-client-react";

export function AdminTours() {
  const queryClient = useQueryClient();
  const { data: tours = [], isLoading } = useGetTours();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState({ title: "", price: 0, seats: 40, status: "open" as any });

  const createTour = useCreateTour({
    mutation: {
      onSuccess: () => {
        setIsFormOpen(false);
        queryClient.invalidateQueries({ queryKey: getGetToursQueryKey() });
      }
    }
  });

  const deleteTour = useDeleteTour({
    mutation: {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetToursQueryKey() })
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTour.mutate({ data: form as any });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-black text-3xl text-gray-900 mb-2">Tours Catalog</h1>
          <p className="text-gray-500 font-medium">Manage your active and upcoming trips</p>
        </div>
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-xl font-bold shadow-lg flex items-center gap-2"
        >
          <Plus size={18} /> New Tour
        </button>
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm mb-8 animate-in slide-in-from-top-4">
          <h3 className="font-black text-lg mb-4">Create Tour</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
              <input required value={form.title} onChange={e=>setForm({...form, title:e.target.value})} className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-gray-900 outline-none font-medium" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Price (₹)</label>
              <input type="number" required value={form.price} onChange={e=>setForm({...form, price:Number(e.target.value)})} className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-gray-900 outline-none font-bold" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Total Seats</label>
              <input type="number" required value={form.seats} onChange={e=>setForm({...form, seats:Number(e.target.value)})} className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-gray-900 outline-none font-bold" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Status</label>
              <select value={form.status} onChange={e=>setForm({...form, status:e.target.value})} className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-gray-900 outline-none font-medium bg-white">
                <option value="open">Open</option>
                <option value="upcoming">Upcoming</option>
                <option value="sold_out">Sold Out</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={()=>setIsFormOpen(false)} className="px-6 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100">Cancel</button>
            <button type="submit" disabled={createTour.isPending} className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold shadow-md">{createTour.isPending ? 'Saving...' : 'Save Tour'}</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map(tour => (
          <div key={tour.id} className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="h-32 p-5 flex flex-col justify-between" style={{ background: `linear-gradient(135deg, ${tour.gradient?.[0] || '#E85D26'}, ${tour.gradient?.[1] || '#D4900A'})` }}>
              <div className="flex justify-between items-start">
                <span className="bg-white/20 text-white backdrop-blur px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{tour.status}</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/40 flex items-center justify-center text-white"><Edit2 size={14}/></button>
                  <button onClick={() => {if(confirm('Are you sure?')) deleteTour.mutate({id:tour.id})}} className="w-8 h-8 rounded-lg bg-red-500/80 hover:bg-red-500 flex items-center justify-center text-white"><Trash2 size={14}/></button>
                </div>
              </div>
              <h3 className="font-black text-xl text-white drop-shadow-md">{tour.title}</h3>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-gray-600 font-bold text-sm">
                  <Users size={16} className="text-gray-400"/> {tour.bookedSeats || 0}/{tour.seats} Booked
                </div>
                <div className="font-black text-xl text-gray-900">₹{tour.price?.toLocaleString()}</div>
              </div>
              <div className="text-sm font-medium text-gray-500 flex items-center gap-2 truncate">
                <MapPin size={14}/> {tour.destinations?.join(", ") || 'No destinations added'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
