import { apiRequest } from "./api";

export const paymentService = {
  async createOrder(planId) {
    return apiRequest("/payments/create-order", {
      method: "POST",
      body: JSON.stringify({ planId }),
    });
  },

  async verifyPayment(payload) {
    return apiRequest("/payments/verify", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async getTransactions() {
    const res = await apiRequest("/payments/history");
    return res.transactions || [];
  },
};
