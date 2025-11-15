import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

interface PrivateRouteProps {
  children: React.ReactNode;
}

export function PrivateRoute({ children }: PrivateRouteProps) {
  const [, setLocation] = useLocation();
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    
    if (!token) {
      setLocation("/admin/login");
      return;
    }

    // Validate token by making a test request
    fetch("/api/admin/validate", {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          localStorage.removeItem("admin_token");
          setLocation("/admin/login");
        } else {
          setIsValidating(false);
        }
      })
      .catch(() => {
        localStorage.removeItem("admin_token");
        setLocation("/admin/login");
      });
  }, [setLocation]);

  if (isValidating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="space-y-4 w-full max-w-md">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
