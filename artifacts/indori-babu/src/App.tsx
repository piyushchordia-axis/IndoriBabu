import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Contexts
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Customer Pages
import { Home } from "@/pages/customer/Home";
import { Tours } from "@/pages/customer/Tours";
import { TourDetail } from "@/pages/customer/TourDetail";
import { Gallery } from "@/pages/customer/Gallery";
import { Announcements } from "@/pages/customer/Announcements";
import { Profile } from "@/pages/customer/Profile";
import { MyBookings } from "@/pages/customer/MyBookings";
import { CustomTour } from "@/pages/customer/CustomTour";

// Admin Pages
import { AdminLogin } from "@/pages/admin/AdminLogin";
import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import { AdminTours } from "@/pages/admin/AdminTours";
import { AdminGallery } from "@/pages/admin/AdminGallery";
import { AdminAnnouncements } from "@/pages/admin/AdminAnnouncements";
import { AdminEnquiries } from "@/pages/admin/AdminEnquiries";
import { AdminBookings } from "@/pages/admin/AdminBookings";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30000,
    },
  },
});

// Protected Admin Route Wrapper
function ProtectedAdminRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAdmin, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full" />
    </div>
  );

  if (!isAdmin) {
    setLocation('/admin/login');
    return null;
  }

  return <Component />;
}

// Protected Customer Route Wrapper
function ProtectedUserRoute({ component: Component }: { component: React.ComponentType }) {
  const { isLoggedIn, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
    </div>
  );

  if (!isLoggedIn) {
    setLocation('/profile');
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Customer App */}
      <Route path="/" component={Home} />
      <Route path="/tours" component={Tours} />
      <Route path="/tours/:id" component={TourDetail} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/announcements" component={Announcements} />
      <Route path="/updates" component={Announcements} />
      <Route path="/profile" component={Profile} />
      <Route path="/custom-tour" component={CustomTour} />
      <Route path="/enquiry" component={CustomTour} />

      {/* Protected Customer Pages */}
      <Route path="/bookings">
        {() => <ProtectedUserRoute component={MyBookings} />}
      </Route>

      {/* Admin Auth */}
      <Route path="/admin/login" component={AdminLogin} />

      {/* Protected Admin Pages */}
      <Route path="/admin">
        {() => <ProtectedAdminRoute component={AdminDashboard} />}
      </Route>
      <Route path="/admin/tours">
        {() => <ProtectedAdminRoute component={AdminTours} />}
      </Route>
      <Route path="/admin/bookings">
        {() => <ProtectedAdminRoute component={AdminBookings} />}
      </Route>
      <Route path="/admin/gallery">
        {() => <ProtectedAdminRoute component={AdminGallery} />}
      </Route>
      <Route path="/admin/announcements">
        {() => <ProtectedAdminRoute component={AdminAnnouncements} />}
      </Route>
      <Route path="/admin/enquiries">
        {() => <ProtectedAdminRoute component={AdminEnquiries} />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <LanguageProvider>
              <Router />
              <Toaster />
            </LanguageProvider>
          </AuthProvider>
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
