const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

async function refreshToken() {
  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  if (data?.accessToken) {
    localStorage.setItem("repix_token", data.accessToken);
    return data.accessToken;
  }
  return null;
}

export async function apiRequest(endpoint, options = {}, retry = true) {
  const token = localStorage.getItem("repix_token");
  const isFormData = options.body instanceof FormData;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (res.status === 401 && retry && !endpoint.startsWith("/auth/")) {
    const newToken = await refreshToken();
    if (newToken) {
      return apiRequest(endpoint, options, false);
    }
    localStorage.removeItem("repix_token");
    localStorage.removeItem("repix_user");
    window.location.href = "/login";
    throw new Error("Session expired. Please sign in again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}
