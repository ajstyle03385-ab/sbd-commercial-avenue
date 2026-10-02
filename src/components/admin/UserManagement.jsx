"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Users,
  UserPlus,
  Shield,
  KeyRound,
  Trash2,
  Lock,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Clock,
  Sparkles,
  Info,
} from "lucide-react";

export default function UserManagement({ currentUser, showToast }) {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirmUser, setDeleteConfirmUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // New user form state
  const [newUser, setNewUser] = useState({
    username: "",
    displayName: "",
    email: "",
    password: "",
    role: "blog_editor", // "blog_editor" or "super_admin"
  });

  // Fetch users
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (res.ok && data.status === "success") {
        setUsers(data.data || []);
      }
    } catch (err) {
      console.error("Error loading users:", err);
      showToast?.("Error loading team accounts", "error");
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Create user
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setModalError("");

    if (!newUser.username.trim() || !newUser.displayName.trim() || !newUser.password.trim()) {
      setModalError("Username, Display Name, and Password are required.");
      return;
    }

    if (newUser.password.length < 6) {
      setModalError("Password must be at least 6 characters long.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newUser,
          createdBy: currentUser?.displayName || "Super Admin",
        }),
      });

      const data = await res.json();

      if (res.ok && data.status === "success") {
        setUsers((prev) => [data.data, ...prev]);
        setIsAddModalOpen(false);
        setNewUser({
          username: "",
          displayName: "",
          email: "",
          password: "",
          role: "blog_editor",
        });
        showToast?.(`User "${data.data.username}" created successfully!`);
      } else {
        setModalError(data.message || "Failed to create user.");
      }
    } catch (err) {
      console.error("Create user error:", err);
      setModalError("Network error while creating user.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle user status (active / inactive)
  const handleToggleStatus = async (user) => {
    const newStatus = user.status === "active" ? "inactive" : "active";

    // Optimistic update
    setUsers((prev) =>
      prev.map((u) => (u._id === user._id ? { ...u, status: newStatus } : u))
    );

    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user._id, status: newStatus }),
      });

      if (res.ok) {
        showToast?.(`User status changed to "${newStatus}"`);
      } else {
        fetchUsers();
        showToast?.("Failed to update status on server", "error");
      }
    } catch (err) {
      fetchUsers();
      showToast?.("Error updating user status", "error");
    }
  };

  // Delete user
  const handleDeleteUser = async () => {
    if (!deleteConfirmUser) return;

    try {
      const res = await fetch(`/api/admin/users?id=${deleteConfirmUser._id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setUsers((prev) => prev.filter((u) => u._id !== deleteConfirmUser._id));
        showToast?.(`User "${deleteConfirmUser.username}" removed`);
        setDeleteConfirmUser(null);
      } else {
        showToast?.("Failed to delete user", "error");
      }
    } catch (err) {
      showToast?.("Error deleting user", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Role-Based Access Control Info Banner */}
      <div className="rounded-2xl border border-[#d5b45f]/30 bg-gradient-to-r from-[#d5b45f]/10 via-[#141620] to-[#101217] p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-[#d5b45f]/20 border border-[#d5b45f]/40 flex items-center justify-center text-[#d5b45f] shrink-0 mt-0.5">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide flex items-center gap-2">
                <span>Role-Based Access Control (RBAC)</span>
                <span className="rounded bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 border border-emerald-500/30 uppercase font-semibold">
                  Secure
                </span>
              </h3>
              <p className="text-xs text-zinc-300 mt-1 max-w-2xl leading-relaxed">
                When you create a user with the <strong>“Blog Editor”</strong> role, they will <strong>ONLY</strong> have access to the Blog Studio. Customer leads, inquiries, brochure downloads, and administrative team settings will be completely hidden from their account.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-4 py-2.5 text-xs font-bold text-black shadow-lg shadow-[#d5b45f]/20 transition cursor-pointer shrink-0"
          >
            <UserPlus className="h-4 w-4" />
            <span>+ Add New User / Blog Editor</span>
          </button>
        </div>
      </div>

      {/* Team Accounts Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101217] shadow-xl">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#d5b45f]" />
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Registered Team Accounts ({users.length})
            </h4>
          </div>
          <span className="text-[11px] text-zinc-400">
            Passwords stored with cryptographic scrypt salt hashing
          </span>
        </div>

        {isLoading ? (
          <div className="py-16 text-center">
            <div className="mx-auto h-7 w-7 border-2 border-[#d5b45f] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs text-zinc-400">Loading team accounts...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="py-16 text-center text-zinc-500 text-xs">
            No additional users registered in database yet. The system fallback Super Admin (admin) is currently active. Click "+ Add New User / Blog Editor" above to create a dedicated writer account.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] text-zinc-400 uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4 font-semibold">User Details</th>
                  <th className="py-3.5 px-4 font-semibold">Assigned Role</th>
                  <th className="py-3.5 px-4 font-semibold">Access Permissions</th>
                  <th className="py-3.5 px-4 font-semibold">Status (Toggle)</th>
                  <th className="py-3.5 px-4 font-semibold">Created / Last Login</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((u) => {
                  const isCurrent = currentUser?.user === u.username;
                  return (
                    <tr key={u._id} className="hover:bg-white/[0.02] transition">
                      {/* Name & Username */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-white flex items-center gap-2">
                          <span>{u.displayName}</span>
                          {isCurrent && (
                            <span className="rounded bg-[#d5b45f]/20 border border-[#d5b45f]/40 px-1.5 py-0.2 text-[9px] text-[#d5b45f] font-mono">
                              (You)
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                          @{u.username}
                        </div>
                        {u.email && <div className="text-[10px] text-zinc-500">{u.email}</div>}
                      </td>

                      {/* Role */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {u.role === "super_admin" ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#d5b45f]/15 border border-[#d5b45f]/30 px-2.5 py-1 text-[11px] font-semibold text-[#d5b45f]">
                            <Shield className="h-3 w-3" />
                            <span>Super Admin</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-1 text-[11px] font-semibold text-cyan-300">
                            <Sparkles className="h-3 w-3" />
                            <span>Blog Editor</span>
                          </span>
                        )}
                      </td>

                      {/* Permissions */}
                      <td className="py-3.5 px-4">
                        <span className="text-zinc-300 text-[11px]">
                          {u.role === "super_admin"
                            ? "Full Access (Leads, Downloads, Blogs, Users)"
                            : "Restricted: Blog Studio Only"}
                        </span>
                      </td>

                      {/* Status Toggle */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleStatus(u)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                            u.status === "active"
                              ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25"
                              : "bg-red-500/15 border-red-500/30 text-red-300 hover:bg-red-500/25"
                          }`}
                          title="Click to toggle account status"
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              u.status === "active" ? "bg-emerald-400" : "bg-red-400"
                            }`}
                          />
                          <span className="capitalize">{u.status || "active"}</span>
                        </button>
                      </td>

                      {/* Last Login / Date */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-zinc-400 text-[11px]">
                        <div>
                          Created:{" "}
                          {new Date(u.createdAt).toLocaleDateString("en-PK", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                        <div className="text-zinc-500 text-[10px] mt-0.5">
                          {u.lastLogin
                            ? `Last seen: ${new Date(u.lastLogin).toLocaleDateString("en-PK")}`
                            : "Never logged in yet"}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {!isCurrent && (
                          <button
                            onClick={() => setDeleteConfirmUser(u)}
                            className="rounded-lg p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition cursor-pointer"
                            title="Delete User Account"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* MODAL: ADD NEW USER */}
      {/* ==================================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#12141c] p-6 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-[#d5b45f]/20 border border-[#d5b45f]/40 flex items-center justify-center text-[#d5b45f]">
                  <UserPlus className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">Create New User Account</h3>
                  <p className="text-[11px] text-zinc-400">Generate credentials for team members</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-xl p-1.5 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {modalError && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">
                  Full Name / Display Name *
                </label>
                <input
                  type="text"
                  required
                  value={newUser.displayName}
                  onChange={(e) => setNewUser({ ...newUser, displayName: e.target.value })}
                  placeholder="e.g. Farhan Ali (Content Specialist)"
                  className="w-full rounded-xl border border-white/10 bg-[#171a24] p-2.5 text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1">
                  Login Username * (lowercase, letters and numbers)
                </label>
                <input
                  type="text"
                  required
                  value={newUser.username}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      username: e.target.value.toLowerCase().replace(/\s+/g, "_"),
                    })
                  }
                  placeholder="e.g. farhan_writer"
                  className="w-full rounded-xl border border-white/10 bg-[#171a24] p-2.5 font-mono text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-zinc-300 font-medium">Password *</label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[10px] text-[#d5b45f] hover:underline"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    placeholder="Enter secure password (min 6 chars)"
                    className="w-full rounded-xl border border-white/10 bg-[#171a24] p-2.5 text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="writer@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#171a24] p-2.5 text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              {/* Role Select */}
              <div className="rounded-xl border border-white/10 bg-[#171a24] p-3 space-y-2">
                <label className="block text-zinc-300 font-medium mb-1">Select User Role *</label>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="blog_editor"
                    checked={newUser.role === "blog_editor"}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    className="mt-0.5 accent-[#d5b45f]"
                  />
                  <div>
                    <span className="font-semibold text-white block">
                      Blog Editor (Recommended for Writers)
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      Has access ONLY to the Blog Studio. Cannot see customer leads, contact numbers, or download logs.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer pt-2 border-t border-white/5">
                  <input
                    type="radio"
                    name="role"
                    value="super_admin"
                    checked={newUser.role === "super_admin"}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    className="mt-0.5 accent-[#d5b45f]"
                  />
                  <div>
                    <span className="font-semibold text-[#d5b45f] block">Super Admin</span>
                    <span className="text-[11px] text-zinc-400">
                      Full administrative access across leads, CRM, downloads, blogs, and user creation.
                    </span>
                  </div>
                </label>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-5 py-2 font-bold text-black shadow-lg transition disabled:opacity-50"
                >
                  {isSubmitting ? "Creating User..." : "Create User Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: DELETE USER CONFIRMATION */}
      {/* ==================================================================== */}
      {deleteConfirmUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl border border-red-500/30 bg-[#141215] p-6 shadow-2xl text-white">
            <div className="flex items-center gap-3 mb-3 text-red-400">
              <AlertCircle className="h-6 w-6" />
              <h3 className="text-base font-semibold">Delete User Account?</h3>
            </div>
            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              Are you sure you want to remove{" "}
              <strong className="text-white">“@{deleteConfirmUser.username}”</strong>? They will no longer be able to log in to the portal.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmUser(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteUser}
                className="rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition"
              >
                Yes, Remove User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
