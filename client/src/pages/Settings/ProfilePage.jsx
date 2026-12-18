import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useToast();
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ name });
      addToast("Profile updated", "success");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">User Profile</h1>
        <p className="mt-1 text-sm text-ink-muted">Manage your personal details.</p>
      </div>

      <form onSubmit={handleSave} className="rounded-xl border border-ink-border bg-canvas-surface p-6 space-y-4">
        <div className="flex items-center gap-4">
          <img src={user?.avatar} alt={user?.name} className="h-14 w-14 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-ink">{user?.name}</p>
            <p className="text-xs text-ink-muted">{user?.email}</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink mb-1">Display Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
