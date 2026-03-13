import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Map, PackageSearch, Megaphone, Images, MessageCircle, LogOut, Shield } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { logout } = useAuth();

  const nav = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Tours", path: "/admin/tours", icon: Map },
    { name: "Bookings", path: "/admin/bookings", icon: PackageSearch },
    { name: "Enquiries", path: "/admin/enquiries", icon: MessageCircle },
    { name: "Updates", path: "/admin/announcements", icon: Megaphone },
    { name: "Gallery", path: "/admin/gallery", icon: Images },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex h-screen sticky top-0">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-lg">
            <Shield size={20} />
          </div>
          <div>
            <h1 className="font-black text-lg text-gray-900 leading-tight">Admin Panel</h1>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Indori Babu</p>
          </div>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          {nav.map((item) => {
            const active = location === item.path || (item.path !== '/admin' && location.startsWith(item.path));
            return (
              <Link key={item.name} href={item.path}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all cursor-pointer ${active ? 'bg-orange-50 text-orange-600 shadow-sm border border-orange-100' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                  <item.icon size={18} className={active ? 'text-orange-500' : 'text-gray-400'} />
                  {item.name}
                </div>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-600 hover:bg-red-50 transition-colors w-full">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 p-4 md:hidden flex justify-between items-center sticky top-0 z-20">
           <h1 className="font-black text-lg text-gray-900">Admin</h1>
           <button onClick={logout} className="p-2 bg-red-50 text-red-600 rounded-lg"><LogOut size={18} /></button>
        </header>
        <div className="p-4 md:p-8 flex-1 overflow-x-hidden">
          {children}
        </div>
        
        {/* Mobile Bottom Nav */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-2 z-50">
          {nav.slice(0, 5).map((item) => (
             <Link key={item.name} href={item.path}>
                <div className={`p-3 rounded-xl flex flex-col items-center gap-1 ${location === item.path ? 'text-orange-600' : 'text-gray-400'}`}>
                  <item.icon size={20} />
                </div>
             </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
