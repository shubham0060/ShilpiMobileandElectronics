import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import About from "@/pages/About";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProducts from "@/pages/admin/Products";
import AdminProductForm from "@/pages/admin/ProductForm";
import AdminShowcase from "@/pages/admin/Showcase";
import AdminCategories from "@/pages/admin/Categories";
import { AdminLayout } from "@/components/AdminLayout";
import { PrivateRoute } from "@/components/PrivateRoute";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/about" component={About} />

      {/* Admin Login */}
      <Route path="/admin" component={() => <Redirect to="/admin/login" />} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/logout" component={() => {
        // Clear auth and redirect to login
        localStorage.removeItem("admin_token");
        return <Redirect to="/admin/login" />;
      }} />

      {/* Protected Admin Routes with Layout */}
      <Route path="/admin/dashboard">
        <PrivateRoute>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </PrivateRoute>
      </Route>
      <Route path="/admin/products">
        <PrivateRoute>
          <AdminLayout>
            <AdminProducts />
          </AdminLayout>
        </PrivateRoute>
      </Route>
      <Route path="/admin/products/:id">
        <PrivateRoute>
          <AdminLayout>
            <AdminProductForm />
          </AdminLayout>
        </PrivateRoute>
      </Route>
      <Route path="/admin/showcase">
        <PrivateRoute>
          <AdminLayout>
            <AdminShowcase />
          </AdminLayout>
        </PrivateRoute>
      </Route>
      <Route path="/admin/categories">
        <PrivateRoute>
          <AdminLayout>
            <AdminCategories />
          </AdminLayout>
        </PrivateRoute>
      </Route>

      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
