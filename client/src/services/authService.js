import { apiRequest } from "./api";
import { MOCK_USER } from "../data/mockData";
import { simulateDelay } from "../utils/formatters";

export const authService = {
  async loginWithGoogle(idToken) {
    if (idToken) {
      const res = await apiRequest("/auth/google", {
        method: "POST",
        body: JSON.stringify({ idToken }),
      });
      return { token: res.accessToken, user: res.user };
    }
    await simulateDelay(500);
    return { token: "mock_jwt_token_repix_2026", user: MOCK_USER };
  },

  async registerWithEmail(name, email, password) {
    const res = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    return { token: res.accessToken, user: res.user };
  },

  async loginWithEmail(email, password) {
    const res = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    return { token: res.accessToken, user: res.user };
  },

  async getProfile() {
    const res = await apiRequest("/auth/me");
    return res.user;
  },

  async updateProfile(updates) {
    const res = await apiRequest("/auth/me", {
      method: "PUT",
      body: JSON.stringify(updates),
    });
    return res.user;
  },

  async logout() {
    await apiRequest("/auth/logout", { method: "POST" }).catch(() => {});
    return { success: true };
  },
};
