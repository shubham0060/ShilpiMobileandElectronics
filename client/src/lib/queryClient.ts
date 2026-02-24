import { QueryClient } from "@tanstack/react-query";

async function throwOnFail(res: Response) {
  if (!res.ok) {
    const body = await res.text();
    let message = `${res.status}: ${body}`;
    
    try {
      const json = JSON.parse(body);
      message = json.error || json.message || message;
    } catch {
      // ignore
    }

    throw new Error(message);
  }

  return res;
}

const getAuthHeaders = () => {
  const token = localStorage.getItem("admin_token");
  if (token) {
    return {
      "Authorization": `Bearer ${token}`,
    };
  }
  return {};
};

async function handleRequest(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  return throwOnFail(res);
}

async function fetchJson(url: string) {
  const getHeaders = (): HeadersInit => {
    const token = localStorage.getItem('admin_token');

    if (!token) {
      return {};
    }

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const res = await fetch(url, {
    headers: getHeaders(),
  });
  return throwOnFail(res).then(r => r.json());
}

export async function apiRequest(method: string, url: string, data?: any) {
  const res = await handleRequest(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(getAuthHeaders() as Record<string, string>),
    },
    body: data ? JSON.stringify(data) : undefined,
  });

  if (res.status === 204) {
    return null;
  }

  return res.json();
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const [url, params] = queryKey as [string, Record<string, any>?];
        
        if (params) {
          const searchParams = new URLSearchParams();
          Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              searchParams.append(key, String(value));
            }
          });
          const fullUrl = `${url}?${searchParams.toString()}`;
          return fetchJson(fullUrl);
        }
        
        return fetchJson(url);
      },
    },
  },
});
