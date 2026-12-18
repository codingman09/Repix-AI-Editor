import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";
import { apiRequest } from "../services/api";
import { MOCK_USER } from "../data/mockData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("repix_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: "welcome", title: "Welcome to REPIX Studio", body: "Your workspace is ready with 30 free credits." },
  ]);

  useEffect(() => {
    const token = localStorage.getItem("repix_token");
    if (!token) return;
    authService
      .getProfile()
      .then((fresh) => {
        const normalized = normalizeUser(fresh);
        localStorage.setItem("repix_user", JSON.stringify(normalized));
        setUser(normalized);
      })
      .catch(() => {});
    apiRequest("/dashboard/credits")
      .then((res) => {
        const txNotifs = (res.transactions || []).map((tx) => ({
          id: tx._id,
          title:
            tx.transactionType === "credit_deduct"
              ? `-${tx.creditsConsumed} Credit${tx.creditsConsumed > 1 ? "s" : ""} Deducted`
              : `+${tx.creditsAdded} Credits Added`,
          body: `${tx.reason} • ${new Date(tx.createdAt).toLocaleString()}`,
        }));
        setNotifications([
          ...txNotifs,
          { id: "welcome", title: "Welcome to REPIX Studio", body: "Your workspace is ready with 30 free credits." },
        ]);
      })
      .catch(() => {});
  }, []);

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const res = await authService.loginWithGoogle();
      localStorage.setItem("repix_token", res.token);
      localStorage.setItem("repix_user", JSON.stringify(res.user));
      setUser(res.user);
      return res.user;
    } finally {
      setLoading(false);
    }
  };

  const normalizeUser = (u) => ({
    ...u,
    aiCreditsRemaining: u.aiCreditsRemaining ?? u.availableCredits ?? 30,
    aiCreditsTotal: u.aiCreditsTotal ?? 30,
    monthlyEditsUsed: u.monthlyEditsUsed ?? 0,
    monthlyEditsTotal: u.monthlyEditsTotal ?? 100,
    avatar: u.avatar || MOCK_USER.avatar,
  });

  const loginWithEmail = async (email, password) => {
    setLoading(true);
    try {
      const res = await authService.loginWithEmail(email, password);
      const normalized = normalizeUser(res.user);
      localStorage.setItem("repix_token", res.token);
      localStorage.setItem("repix_user", JSON.stringify(normalized));
      setUser(normalized);
      return normalized;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const res = await authService.registerWithEmail(name, email, password);
      const normalized = normalizeUser(res.user);
      localStorage.setItem("repix_token", res.token);
      localStorage.setItem("repix_user", JSON.stringify(normalized));
      setUser(normalized);
      return normalized;
    } finally {
      setLoading(false);
    }
  };

  const deductCredits = (amount = 1, reason = "AI Tool") => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = {
        ...prev,
        aiCreditsRemaining: Math.max(0, prev.aiCreditsRemaining - amount),
        monthlyEditsUsed: prev.monthlyEditsUsed + 1,
      };
      localStorage.setItem("repix_user", JSON.stringify(updated));
      return updated;
    });
    setNotifications((prev) => [
      { id: Date.now(), title: `-${amount} Credit${amount > 1 ? "s" : ""} Deducted`, body: `Used for ${reason}` },
      ...prev,
    ]);
  };

  const syncCredits = (creditsRemaining, reason) => {
    if (typeof creditsRemaining === "number") {
      setUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, aiCreditsRemaining: creditsRemaining, availableCredits: creditsRemaining };
        localStorage.setItem("repix_user", JSON.stringify(updated));
        return updated;
      });
    }
    if (reason) {
      setNotifications((prev) => [{ id: Date.now(), title: "Credits Updated", body: reason }, ...prev]);
    }
  };

  const upgradePlan = (planId) => {
    setUser((prev) => {
      const base = prev || MOCK_USER;
      const credits = planId === "premium" ? 200 : planId === "pro" ? 50 : 5;
      const updated = {
        ...base,
        plan: planId,
        aiCreditsRemaining: credits,
        aiCreditsTotal: credits,
      };
      localStorage.setItem("repix_user", JSON.stringify(updated));
      return updated;
    });
  };

  const updateProfile = async (updates) => {
    const updated = await authService.updateProfile(updates);
    const merged = { ...user, ...updated };
    localStorage.setItem("repix_user", JSON.stringify(merged));
    setUser(merged);
    return merged;
  };

  const logout = async () => {
    await authService.logout();
    localStorage.removeItem("repix_token");
    localStorage.removeItem("repix_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        notifications,
        loginWithGoogle,
        loginWithEmail,
        register,
        deductCredits,
        syncCredits,
        upgradePlan,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
