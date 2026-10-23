"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Shield,
  Users,
  Phone,
  Mail,
  CheckCircle2,
  Clock,
  Download,
  Search,
  Trash2,
  Plus,
  RefreshCw,
  ExternalLink,
  Eye,
  LogOut,
  FileSpreadsheet,
  AlertCircle,
  X,
  Lock,
  User,
  Sparkles,
  TrendingUp,
  PhoneCall,
  Send,
  FileText,
  UserPlus,
} from "lucide-react";
import BlogManagement from "@/components/admin/BlogManagement";
import UserManagement from "@/components/admin/UserManagement";

export default function AdminDashboard() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard Data State
  const [inquiries, setInquiries] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("leads"); // "leads" | "downloads" | "blogs" | "users" | "info"
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" | "oldest"
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState(null);

  // Modals & Action Notices
  const [selectedLead, setSelectedLead] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [actionNotice, setActionNotice] = useState(null);
  const [isClearingCache, setIsClearingCache] = useState(false);
  const [lastCacheCleared, setLastCacheCleared] = useState(null);

  // New Lead Form State
  const [newLead, setNewLead] = useState({
    name: "",
    phone: "",
    email: "",
    unitType: "Commercial Retail Showroom (Ground + Mezzanine)",
    status: "New",
    source: "Manual Entry (Sales Desk)",
    message: "",
  });
  const [isSubmittingNewLead, setIsSubmittingNewLead] = useState(false);

  // Toast notification helper
  const showToast = useCallback((message, type = "success") => {
    setActionNotice({ message, type });
    setTimeout(() => {
      setActionNotice(null);
    }, 3500);
  }, []);

  // Check login on mount
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem("sbd_admin_auth");
      if (savedAuth) {
        const parsed = JSON.parse(savedAuth);
        if (parsed.authenticated) {
          setIsAuthenticated(true);
          setCurrentUser(parsed);
          // If user is a blog_editor, restrict initial tab to "blogs"
          if (parsed.role === "blog_editor") {
            setActiveTab("blogs");
          }
        }
      }
    } catch (e) {
      console.error("Auth check error", e);
    } finally {
      setIsCheckingAuth(false);
    }
  }, []);

  // Fetch inquiries from API (Super Admin only)
  const fetchInquiries = useCallback(
    async (silent = false) => {
      if (currentUser?.role === "blog_editor") return;
      if (!silent) setIsLoading(true);
      try {
        const res = await fetch("/api/inquiries?limit=300");
        const data = await res.json();
        if (data.status === "success") {
          setInquiries(data.data || []);
          setLastRefreshed(new Date());
        }
      } catch (error) {
        console.error("Error loading inquiries:", error);
      } finally {
        if (!silent) setIsLoading(false);
      }
    },
    [currentUser?.role]
  );

  // Fetch download logs (Super Admin only)
  const fetchDownloads = useCallback(async () => {
    if (currentUser?.role === "blog_editor") return;
    try {
      const res = await fetch("/api/downloads");
      const data = await res.json();
      if (data.status === "success") {
        setDownloads(data.data || []);
      }
    } catch (error) {
      console.error("Error loading downloads:", error);
    }
  }, [currentUser?.role]);

  // Load data once authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    if (currentUser?.role !== "blog_editor") {
      fetchInquiries();
      fetchDownloads();
    }
  }, [isAuthenticated, currentUser?.role, fetchInquiries, fetchDownloads]);

  // Auto-refresh interval (for leads)
  useEffect(() => {
    if (!isAuthenticated || !autoRefresh || currentUser?.role === "blog_editor") return;
    const interval = setInterval(() => {
      fetchInquiries(true);
    }, 30000);
    return () => clearInterval(interval);
  }, [isAuthenticated, autoRefresh, currentUser?.role, fetchInquiries]);

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
        }),
      });

      const data = await res.json();

      if (res.ok && data.status === "success") {
        setIsAuthenticated(true);
        setCurrentUser(data.data);
        localStorage.setItem("sbd_admin_auth", JSON.stringify(data.data));

        // Enforce tab for Blog Editor
        if (data.data.role === "blog_editor") {
          setActiveTab("blogs");
        } else {
          setActiveTab("leads");
        }
      } else {
        setLoginError(data.message || "Invalid username or password. Please try again.");
      }
    } catch (error) {
      setLoginError("Server connection error. Please verify server is running.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem("sbd_admin_auth");
  };

  // Clear Server & Browser Cache handler
  const handleClearCache = async () => {
    if (isClearingCache) return;
    setIsClearingCache(true);

    try {
      // 1. Purge Next.js server-side route & data caches
      const res = await fetch("/api/admin/cache", {
        method: "POST",
        cache: "no-store",
      });

      // 2. Purge Browser Cache Storage API (if supported)
      if (typeof window !== "undefined" && "caches" in window) {
        const cacheNames = await window.caches.keys();
        await Promise.all(cacheNames.map((name) => window.caches.delete(name)));
      }

      // 3. Clear sessionStorage and non-auth localStorage entries
      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.clear();
          const savedAuth = window.localStorage.getItem("sbd_admin_auth");
          window.localStorage.clear();
          if (savedAuth) {
            window.localStorage.setItem("sbd_admin_auth", savedAuth);
          }
        } catch (storageErr) {
          console.warn("Storage clear warning:", storageErr);
        }
      }

      // 4. Refresh live admin data
      if (currentUser?.role !== "blog_editor") {
        await Promise.all([fetchInquiries(true), fetchDownloads()]);
      }

      const now = new Date();
      setLastCacheCleared(now);

      if (res.ok) {
        showToast("All server & browser caches cleared successfully!");
      } else {
        showToast("Browser cache cleared, but server cache returned a warning", "error");
      }
    } catch (error) {
      console.error("Error clearing cache:", error);
      showToast("Error while clearing cache", "error");
    } finally {
      setIsClearingCache(false);
    }
  };

  // Update lead status
  const handleStatusChange = async (leadId, newStatus) => {
    try {
      setInquiries((prev) =>
        prev.map((item) => (item._id === leadId ? { ...item, status: newStatus } : item))
      );

      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: leadId, status: newStatus }),
      });

      if (res.ok) {
        showToast(`Status updated to "${newStatus}"`);
      } else {
        fetchInquiries(true);
        showToast("Failed to update status on server", "error");
      }
    } catch (error) {
      fetchInquiries(true);
      showToast("Error updating status", "error");
    }
  };

  // Delete lead
  const handleDeleteLead = async (leadId) => {
    try {
      const res = await fetch(`/api/inquiries?id=${leadId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item._id !== leadId));
        setDeleteConfirmId(null);
        if (selectedLead?._id === leadId) setSelectedLead(null);
        showToast("Lead successfully deleted");
      } else {
        showToast("Could not delete lead", "error");
      }
    } catch (error) {
      showToast("Error deleting lead", "error");
    }
  };

  // Create manual lead
  const handleCreateLead = async (e) => {
    e.preventDefault();
    if (!newLead.name || !newLead.phone) {
      showToast("Name and Phone number are required", "error");
      return;
    }

    setIsSubmittingNewLead(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLead),
      });

      const data = await res.json();
      if (res.ok && data.status === "success") {
        setInquiries((prev) => [data.data, ...prev]);
        setIsAddModalOpen(false);
        setNewLead({
          name: "",
          phone: "",
          email: "",
          unitType: "Commercial Retail Showroom (Ground + Mezzanine)",
          status: "New",
          source: "Manual Entry (Sales Desk)",
          message: "",
        });
        showToast("New lead recorded successfully");
      } else {
        showToast(data.message || "Failed to add lead", "error");
      }
    } catch (error) {
      showToast("Server error recording lead", "error");
    } finally {
      setIsSubmittingNewLead(false);
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (inquiries.length === 0) {
      showToast("No leads available to export", "error");
      return;
    }

    const headers = [
      "ID",
      "Date",
      "Time",
      "Customer Name",
      "Phone Number",
      "Email Address",
      "Unit / Property Type",
      "Status",
      "Source",
      "Estimated Price (PKR)",
      "Down Payment (PKR)",
      "Monthly Installment (PKR)",
      "Customer Message",
    ];

    const rows = inquiries.map((lead) => {
      const createdDate = lead.createdAt ? new Date(lead.createdAt) : new Date();
      const dateStr = createdDate.toLocaleDateString("en-PK");
      const timeStr = createdDate.toLocaleTimeString("en-PK", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const cleanText = (str) =>
        str ? `"${String(str).replace(/"/g, '""').replace(/(\r\n|\n|\r)/gm, " ")}"` : '""';

      return [
        cleanText(lead._id),
        cleanText(dateStr),
        cleanText(timeStr),
        cleanText(lead.name),
        cleanText(lead.phone),
        cleanText(lead.email || "N/A"),
        cleanText(lead.unitType || "General"),
        cleanText(lead.status || "New"),
        cleanText(lead.source || "Website"),
        cleanText(lead.estimatedPricePKR || ""),
        cleanText(lead.downPaymentPKR || ""),
        cleanText(lead.monthlyInstallmentPKR || ""),
        cleanText(lead.message || ""),
      ].join(",");
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `SBD_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Leads exported to CSV successfully");
  };

  // Helper to format clean WhatsApp link
  const getWhatsAppLink = (phone, name, unitType) => {
    let cleanPhone = String(phone || "").replace(/[^0-9]/g, "");
    if (cleanPhone.startsWith("0")) {
      cleanPhone = "92" + cleanPhone.substring(1);
    } else if (cleanPhone.length === 10) {
      cleanPhone = "92" + cleanPhone;
    }
    const text = encodeURIComponent(
      `Assalam o Alaikum ${name || "Sir/Madam"}! Thank you for your inquiry for SBD Commercial Avenue (${
        unitType || "Commercial Space"
      }). How can we assist you today with the pricing & booking details?`
    );
    return `https://wa.me/${cleanPhone}?text=${text}`;
  };

  // Calculate high-level KPIs
  const stats = useMemo(() => {
    const total = inquiries.length;
    const newLeads = inquiries.filter((i) => (i.status || "New") === "New").length;
    const contacted = inquiries.filter(
      (i) => i.status === "Contacted" || i.status === "Follow Up"
    ).length;
    const booked = inquiries.filter((i) => i.status === "Qualified" || i.status === "Booked").length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = inquiries.filter((i) => {
      if (!i.createdAt) return false;
      const d = new Date(i.createdAt);
      return d >= today;
    }).length;

    return { total, newLeads, contacted, booked, todayCount };
  }, [inquiries]);

  // Filtered and sorted inquiries
  const filteredInquiries = useMemo(() => {
    return inquiries
      .filter((item) => {
        if (selectedStatus !== "All" && item.status !== selectedStatus) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            item.name?.toLowerCase().includes(q) ||
            item.phone?.toLowerCase().includes(q) ||
            item.email?.toLowerCase().includes(q) ||
            item.unitType?.toLowerCase().includes(q) ||
            item.message?.toLowerCase().includes(q) ||
            item.source?.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || 0);
        const dateB = new Date(b.createdAt || 0);
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
  }, [inquiries, selectedStatus, searchQuery, sortOrder]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "New":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Contacted":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
      case "Follow Up":
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
      case "Qualified":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Booked":
        return "bg-yellow-400/20 text-yellow-300 border-yellow-400/40 font-semibold";
      case "Closed":
        return "bg-zinc-500/15 text-zinc-400 border-zinc-500/30";
      default:
        return "bg-zinc-500/15 text-zinc-400 border-zinc-500/30";
    }
  };

  // Loading screen while checking auth
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#090a0d] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 border-2 border-[#d5b45f] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-widest text-[#d5b45f]/70">
            Verifying Admin Security...
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // 1. LOGIN SCREEN (If not authenticated)
  // --------------------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#07080a] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden text-white selection:bg-[#d5b45f] selection:text-black">
        {/* Ambient Glows */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#d5b45f]/[0.08] rounded-full blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-40 right-10 w-[500px] h-[400px] bg-amber-600/[0.05] rounded-full blur-[160px]" />

        <div className="relative w-full max-w-md">
          {/* Card Container */}
          <div className="rounded-3xl border border-white/10 bg-[#101217]/90 backdrop-blur-2xl p-8 sm:p-10 shadow-2xl shadow-black/80">
            {/* Header / Brand */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-[#d5b45f]/20 to-[#8c6d1f]/10 border border-[#d5b45f]/40 mb-4 shadow-lg shadow-[#d5b45f]/10">
                <Shield className="h-8 w-8 text-[#d5b45f]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Admin & Editorial Portal
              </h1>
              <p className="mt-1 text-xs text-zinc-400">
                SBD Commercial Avenue • Nawaz Group of Companies
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] text-zinc-400">
                <Lock className="h-3 w-3 text-[#d5b45f]" />
                <span>Super Admin or Blog Editor Login</span>
              </div>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <p>{loginError}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 font-medium mb-2">
                  Portal Username
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="e.g. admin or writer username"
                    autoComplete="username"
                    className="w-full rounded-xl border border-white/10 bg-[#16181f] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none focus:ring-1 focus:ring-[#d5b45f] transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-medium">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[11px] text-[#d5b45f] hover:underline cursor-pointer"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter account password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-white/10 bg-[#16181f] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none focus:ring-1 focus:ring-[#d5b45f] transition"
                  />
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full mt-2 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] py-3 text-sm font-semibold text-black shadow-lg shadow-[#d5b45f]/20 transition duration-200 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <>
                    <div className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Authenticating Secure Access...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Sign In to Dashboard</span>
                  </>
                )}
              </button>
            </form>

            {/* Back to public site */}
            <div className="mt-8 text-center">
              <Link
                href="/"
                className="text-xs text-zinc-400 hover:text-[#d5b45f] transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>← Back to Public Website</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isBlogEditor = currentUser?.role === "blog_editor";

  // --------------------------------------------------------------------------
  // 2. MAIN ADMIN DASHBOARD
  // --------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#08090c] text-zinc-100 selection:bg-[#d5b45f] selection:text-black pb-20">
      {/* Toast Notification */}
      {actionNotice && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 shadow-2xl border text-xs font-medium transition-all duration-300 animate-in fade-in slide-in-from-top-4 ${
            actionNotice.type === "error"
              ? "bg-red-950/90 border-red-500/50 text-red-200"
              : "bg-emerald-950/90 border-emerald-500/50 text-emerald-200"
          }`}
        >
          {actionNotice.type === "error" ? (
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          )}
          <span>{actionNotice.message}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0d0e13]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          {/* Logo & Portal Title */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#d5b45f]/15 border border-[#d5b45f]/30">
              <Shield className="h-5 w-5 text-[#d5b45f]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white tracking-wide">
                  SBD Commercial Avenue
                </span>
                {isBlogEditor ? (
                  <span className="rounded bg-cyan-500/20 border border-cyan-500/30 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cyan-300">
                    Blog Studio
                  </span>
                ) : (
                  <span className="rounded bg-[#d5b45f]/20 border border-[#d5b45f]/30 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#d5b45f]">
                    Super Admin
                  </span>
                )}
              </div>
              <p className="text-[10px] text-zinc-400">
                {isBlogEditor
                  ? `Content Editorial Portal • Logged in as ${currentUser?.displayName || currentUser?.user}`
                  : `Nawaz Group • Real-Time CRM & CMS Management`}
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* MongoDB status */}
            <div className="hidden md:flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Database Active</span>
            </div>

            {/* Clear Cache Button */}
            <button
              onClick={handleClearCache}
              disabled={isClearingCache}
              title="Purge server route cache, CMS cache, and browser storage cache"
              className="flex items-center gap-1.5 rounded-lg border border-[#d5b45f]/40 bg-[#d5b45f]/15 hover:bg-[#d5b45f]/25 px-3 py-1.5 text-xs font-medium text-[#d5b45f] transition cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isClearingCache ? "animate-spin" : ""}`} />
              <span>{isClearingCache ? "Clearing..." : "Clear Cache"}</span>
            </button>

            {/* Visit Website Link */}
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:text-white transition"
            >
              <span>View Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>

            {/* User Chip */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-300">
              <User className="h-3.5 w-3.5 text-[#d5b45f]" />
              <span className="font-medium">{currentUser?.displayName || currentUser?.user}</span>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 text-xs font-medium text-red-300 hover:text-red-200 transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 border-b border-white/10 mb-6 overflow-x-auto">
          {/* If Blog Editor: ONLY show Blogs Tab */}
          {isBlogEditor ? (
            <button
              onClick={() => setActiveTab("blogs")}
              className="flex items-center gap-2 border-b-2 border-[#d5b45f] py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[#d5b45f] cursor-default"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>📝 Blog Management & Publishing</span>
            </button>
          ) : (
            /* Super Admin Tabs */
            <>
              <button
                onClick={() => setActiveTab("leads")}
                className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${
                  activeTab === "leads"
                    ? "border-[#d5b45f] text-[#d5b45f]"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                <span>Form Submissions ({inquiries.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("downloads")}
                className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${
                  activeTab === "downloads"
                    ? "border-[#d5b45f] text-[#d5b45f]"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <Download className="h-3.5 w-3.5" />
                <span>Brochure Downloads ({downloads.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("blogs")}
                className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${
                  activeTab === "blogs"
                    ? "border-[#d5b45f] text-[#d5b45f]"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>📝 Blog Management</span>
              </button>

              <button
                onClick={() => setActiveTab("users")}
                className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${
                  activeTab === "users"
                    ? "border-[#d5b45f] text-[#d5b45f]"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>👥 Team & Blog Writers</span>
              </button>

              <button
                onClick={() => setActiveTab("info")}
                className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${
                  activeTab === "info"
                    ? "border-[#d5b45f] text-[#d5b45f]"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                <Shield className="h-3.5 w-3.5" />
                <span>Security & Credentials</span>
              </button>
            </>
          )}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* TAB: BLOG MANAGEMENT (Visible to both Super Admin & Blog Editor) */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === "blogs" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  <span>Editorial & Blog Studio</span>
                  <span className="rounded-full bg-[#d5b45f]/20 text-[#d5b45f] border border-[#d5b45f]/40 text-[10px] px-2.5 py-0.5 uppercase tracking-wider font-semibold">
                    Live CMS
                  </span>
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  Create, format, and publish articles, market investment guides, and construction updates for visitors.
                </p>
              </div>
            </div>

            <BlogManagement currentUser={currentUser} showToast={showToast} />
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB: USER MANAGEMENT (SUPER ADMIN ONLY) */}
        {/* ------------------------------------------------------------------ */}
        {!isBlogEditor && activeTab === "users" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Team & Writer Account Management
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  Create dedicated user credentials for content creators with isolated blog-only permissions.
                </p>
              </div>
            </div>

            <UserManagement currentUser={currentUser} showToast={showToast} />
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: LEADS MANAGEMENT (SUPER ADMIN ONLY) */}
        {/* ------------------------------------------------------------------ */}
        {!isBlogEditor && activeTab === "leads" && (
          <div className="space-y-6">
            {/* Header & Quick Action Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Customer Leads & Inquiries
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  All website form submissions are instantly captured and stored here for your sales team.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                    autoRefresh
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                      : "border-white/10 bg-white/5 text-zinc-400"
                  }`}
                  title="Toggle automatic refresh every 30 seconds"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${autoRefresh ? "animate-spin-slow" : ""}`} />
                  <span>Auto-Sync {autoRefresh ? "ON" : "OFF"}</span>
                </button>

                <button
                  onClick={() => fetchInquiries()}
                  disabled={isLoading}
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
                  <span>Refresh</span>
                </button>

                <button
                  onClick={handleExportCSV}
                  className="flex items-center gap-1.5 rounded-lg border border-[#d5b45f]/40 bg-[#d5b45f]/15 hover:bg-[#d5b45f]/25 px-3 py-2 text-xs font-medium text-[#d5b45f] transition cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Export CSV (Excel)</span>
                </button>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-3.5 py-2 text-xs font-semibold text-black transition cursor-pointer shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>+ Add Lead</span>
                </button>
              </div>
            </div>

            {/* 4 Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#101217] p-4 sm:p-5">
                <div className="flex items-center justify-between text-zinc-400 mb-2">
                  <span className="text-xs uppercase tracking-wider font-medium">Total Inquiries</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-zinc-300">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">{stats.total}</div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-zinc-400">
                  <TrendingUp className="h-3 w-3 text-emerald-400" />
                  <span>{stats.todayCount} received today</span>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.04] p-4 sm:p-5">
                <div className="flex items-center justify-between text-amber-400 mb-2">
                  <span className="text-xs uppercase tracking-wider font-medium">New Leads</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                    <Sparkles className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-amber-400">{stats.newLeads}</div>
                <div className="mt-1 text-[11px] text-amber-400/80">
                  {stats.newLeads > 0 ? "⚠️ Requires immediate contact" : "All caught up"}
                </div>
              </div>

              <div className="rounded-2xl border border-blue-500/30 bg-blue-500/[0.04] p-4 sm:p-5">
                <div className="flex items-center justify-between text-blue-400 mb-2">
                  <span className="text-xs uppercase tracking-wider font-medium">In Follow-Up</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-blue-400">{stats.contacted}</div>
                <div className="mt-1 text-[11px] text-zinc-400">Contacted / Follow-up active</div>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-4 sm:p-5">
                <div className="flex items-center justify-between text-emerald-400 mb-2">
                  <span className="text-xs uppercase tracking-wider font-medium">Qualified / Booked</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400">{stats.booked}</div>
                <div className="mt-1 text-[11px] text-zinc-400">High intent / Finalized</div>
              </div>
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101217] p-4">
              <div className="relative flex-1 max-w-md">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
                  <Search className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, phone, email, unit..."
                  className="w-full rounded-xl border border-white/10 bg-[#161820] py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:border-[#d5b45f] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {["All", "New", "Contacted", "Follow Up", "Qualified", "Booked", "Closed"].map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                        selectedStatus === status
                          ? "bg-[#d5b45f] text-black font-semibold"
                          : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {status}
                      {status !== "All" && (
                        <span className="ml-1.5 opacity-70">
                          ({inquiries.filter((i) => (i.status || "New") === status).length})
                        </span>
                      )}
                    </button>
                  )
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-400">Sort:</span>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#161820] px-2.5 py-1.5 text-xs text-zinc-300 focus:border-[#d5b45f] focus:outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>

            {/* Leads Table Container */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101217] shadow-xl">
              {isLoading ? (
                <div className="py-16 text-center">
                  <div className="mx-auto h-8 w-8 border-2 border-[#d5b45f] border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-xs text-zinc-400">Loading leads from MongoDB database...</p>
                </div>
              ) : filteredInquiries.length === 0 ? (
                <div className="py-16 px-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-zinc-500 mb-4">
                    <Users className="h-7 w-7" />
                  </div>
                  <h3 className="text-base font-semibold text-white">No Leads Found</h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto mt-1">
                    {searchQuery || selectedStatus !== "All"
                      ? "No leads matched your filter criteria. Try clearing search or status filters."
                      : "No customer inquiries have been submitted yet."}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02] text-zinc-400 uppercase tracking-wider text-[10px]">
                        <th className="py-3.5 px-4 font-semibold">Date & Time</th>
                        <th className="py-3.5 px-4 font-semibold">Customer Name</th>
                        <th className="py-3.5 px-4 font-semibold">Contact / Actions</th>
                        <th className="py-3.5 px-4 font-semibold">Interested Unit</th>
                        <th className="py-3.5 px-4 font-semibold">Message / Details</th>
                        <th className="py-3.5 px-4 font-semibold">Status</th>
                        <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredInquiries.map((lead) => {
                        const dateObj = lead.createdAt ? new Date(lead.createdAt) : new Date();
                        const formattedDate = dateObj.toLocaleDateString("en-PK", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        });
                        const formattedTime = dateObj.toLocaleTimeString("en-PK", {
                          hour: "2-digit",
                          minute: "2-digit",
                        });

                        const waLink = getWhatsAppLink(lead.phone, lead.name, lead.unitType);

                        return (
                          <tr
                            key={lead._id}
                            className="hover:bg-white/[0.02] transition duration-150 group"
                          >
                            <td className="py-3.5 px-4 whitespace-nowrap text-zinc-400">
                              <div className="font-medium text-zinc-300">{formattedDate}</div>
                              <div className="text-[10px] text-zinc-500">{formattedTime}</div>
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="font-semibold text-white text-sm">{lead.name}</div>
                              <div className="text-[10px] text-zinc-400 flex items-center gap-1 mt-0.5">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d5b45f]" />
                                <span>{lead.source || "Website Contact Form"}</span>
                              </div>
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs text-zinc-200 font-medium mb-1.5">
                                {lead.phone}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <a
                                  href={waLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-md bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366] text-[#25D366] hover:text-black px-2 py-0.5 text-[10px] font-semibold transition"
                                >
                                  <Send className="h-2.5 w-2.5" />
                                  <span>WhatsApp</span>
                                </a>

                                <a
                                  href={`tel:${lead.phone}`}
                                  className="inline-flex items-center gap-1 rounded-md bg-white/5 border border-white/10 hover:bg-white/15 text-zinc-300 px-2 py-0.5 text-[10px] transition"
                                >
                                  <Phone className="h-2.5 w-2.5" />
                                  <span>Call</span>
                                </a>

                                {lead.email && (
                                  <a
                                    href={`mailto:${lead.email}`}
                                    className="inline-flex items-center gap-1 rounded-md bg-white/5 border border-white/10 hover:bg-white/15 text-zinc-300 px-2 py-0.5 text-[10px] transition"
                                  >
                                    <Mail className="h-2.5 w-2.5" />
                                    <span>Email</span>
                                  </a>
                                )}
                              </div>
                            </td>

                            <td className="py-3.5 px-4 max-w-[220px]">
                              <div className="font-medium text-zinc-200 text-xs truncate">
                                {lead.unitType || "General Inquiry"}
                              </div>
                              {lead.downPaymentPKR && (
                                <div className="text-[10px] text-[#d5b45f] mt-0.5">
                                  Down: PKR {lead.downPaymentPKR.toLocaleString()}
                                </div>
                              )}
                            </td>

                            <td className="py-3.5 px-4 max-w-[260px]">
                              {lead.message ? (
                                <p className="text-zinc-400 text-xs line-clamp-2" title={lead.message}>
                                  {lead.message}
                                </p>
                              ) : (
                                <span className="text-zinc-600 italic text-[11px]">
                                  No message provided
                                </span>
                              )}
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <select
                                value={lead.status || "New"}
                                onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none transition cursor-pointer ${getStatusBadge(
                                  lead.status || "New"
                                )}`}
                              >
                                <option value="New" className="bg-[#161820] text-amber-400">
                                  ● New
                                </option>
                                <option value="Contacted" className="bg-[#161820] text-blue-400">
                                  ● Contacted
                                </option>
                                <option value="Follow Up" className="bg-[#161820] text-purple-400">
                                  ● Follow Up
                                </option>
                                <option value="Qualified" className="bg-[#161820] text-emerald-400">
                                  ● Qualified
                                </option>
                                <option value="Booked" className="bg-[#161820] text-yellow-400">
                                  ★ Booked
                                </option>
                                <option value="Closed" className="bg-[#161820] text-zinc-400">
                                  ✕ Closed
                                </option>
                              </select>
                            </td>

                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => setSelectedLead(lead)}
                                  className="rounded-lg p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 transition"
                                  title="View full lead record"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(lead._id)}
                                  className="rounded-lg p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition"
                                  title="Delete lead"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: BROCHURE DOWNLOADS LOG (SUPER ADMIN ONLY) */}
        {/* ------------------------------------------------------------------ */}
        {!isBlogEditor && activeTab === "downloads" && (
          <div className="rounded-2xl border border-white/10 bg-[#101217] overflow-hidden shadow-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Marketing Material & Blueprint Downloads
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Tracks users downloading the official floor plan blueprints and payment schedules.
                </p>
              </div>
              <button
                onClick={fetchDownloads}
                className="flex items-center gap-1 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Refresh Logs</span>
              </button>
            </div>

            {downloads.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 text-xs">
                No download events logged yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02] text-zinc-400 uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-4">Date & Time</th>
                      <th className="py-3 px-4">Document Name</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Visitor IP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {downloads.map((item) => (
                      <tr key={item._id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 text-zinc-400">
                          {new Date(item.createdAt).toLocaleString("en-PK")}
                        </td>
                        <td className="py-3 px-4 font-medium text-white flex items-center gap-2">
                          <Download className="h-3.5 w-3.5 text-[#d5b45f]" />
                          <span>{item.docName}</span>
                        </td>
                        <td className="py-3 px-4 text-zinc-300">{item.docType}</td>
                        <td className="py-3 px-4 font-mono text-[11px] text-zinc-500">
                          {item.ipAddress}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 3: PORTAL SECURITY & INFO (SUPER ADMIN ONLY) */}
        {/* ------------------------------------------------------------------ */}
        {!isBlogEditor && activeTab === "info" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#101217] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-[#d5b45f]/15 border border-[#d5b45f]/30 flex items-center justify-center">
                  <Lock className="h-5 w-5 text-[#d5b45f]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Access Credentials & Security</h3>
                  <p className="text-xs text-zinc-400">Admin security architecture</p>
                </div>
              </div>
              <div className="space-y-3 text-xs bg-[#0b0c10] border border-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Current Logged User:</span>
                  <code className="text-[#d5b45f] font-semibold bg-white/5 px-2 py-1 rounded">
                    {currentUser?.user || "admin"} ({currentUser?.role})
                  </code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Default Super User:</span>
                  <code className="text-[#d5b45f] font-semibold bg-white/5 px-2 py-1 rounded">
                    admin user
                  </code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Portal Hidden Route:</span>
                  <code className="text-zinc-200 bg-white/5 px-2 py-1 rounded">/admin-sbd</code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Search Engine Indexing:</span>
                  <span className="text-red-400 font-semibold text-[11px]">
                    Disallowed (noindex, nofollow)
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101217] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Sales Desk & Blog Routing</h3>
                  <p className="text-xs text-zinc-400">System integrations summary</p>
                </div>
              </div>
              <div className="space-y-3 text-xs text-zinc-300">
                <p>
                  • <strong>Leads Inquiries:</strong> Stored securely in MongoDB collection{" "}
                  <code>inquiries</code>.
                </p>
                <p>
                  • <strong>Blogs Collection:</strong> Published articles live in MongoDB collection{" "}
                  <code>blogs</code> and render automatically for web visitors.
                </p>
                <p>
                  • <strong>Blog Editor Isolation:</strong> Users with role <code>blog_editor</code>{" "}
                  cannot query or view customer leads.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101217] p-6 md:col-span-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <RefreshCw className={`h-5 w-5 text-[#d5b45f] ${isClearingCache ? "animate-spin" : ""}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">System & Cache Management</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Purge server-side Next.js page/route cache, blog CMS cache, and browser storage cache so visitors immediately see the latest updates.
                    </p>
                    {lastCacheCleared && (
                      <p className="text-[11px] text-emerald-400 mt-1.5">
                        ✓ Last cleared at {lastCacheCleared.toLocaleTimeString("en-PK")}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleClearCache}
                  disabled={isClearingCache}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d5b45f] to-[#b89542] hover:from-[#e2c374] hover:to-[#c8a44d] px-5 py-2.5 text-xs font-semibold text-black shadow-lg shadow-[#d5b45f]/20 transition cursor-pointer disabled:opacity-50 shrink-0"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isClearingCache ? "animate-spin" : ""}`} />
                  <span>{isClearingCache ? "Clearing All Caches..." : "Clear All Cache Now"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* -------------------------------------------------------------------- */}
      {/* MODAL 1: VIEW FULL LEAD DETAILS */}
      {/* -------------------------------------------------------------------- */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#12141a] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-[#d5b45f]/20 flex items-center justify-center">
                  <User className="h-4 w-4 text-[#d5b45f]" />
                </div>
                <h3 className="text-base font-semibold text-white">Lead Details Record</h3>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="rounded-lg p-1 text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-xl">
                  <span className="text-[10px] uppercase text-zinc-400 font-medium">Customer Name</span>
                  <div className="text-sm font-semibold text-white mt-0.5">{selectedLead.name}</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl">
                  <span className="text-[10px] uppercase text-zinc-400 font-medium">Contact Phone</span>
                  <div className="text-sm font-mono text-zinc-200 mt-0.5">{selectedLead.phone}</div>
                </div>
              </div>

              {selectedLead.email && (
                <div className="bg-white/5 p-3 rounded-xl">
                  <span className="text-[10px] uppercase text-zinc-400 font-medium">Email Address</span>
                  <div className="text-sm text-zinc-200 mt-0.5">{selectedLead.email}</div>
                </div>
              )}

              <div className="bg-white/5 p-3 rounded-xl">
                <span className="text-[10px] uppercase text-zinc-400 font-medium">Interested Unit</span>
                <div className="text-sm text-[#d5b45f] font-medium mt-0.5">{selectedLead.unitType}</div>
              </div>

              <div className="bg-white/5 p-3 rounded-xl">
                <span className="text-[10px] uppercase text-zinc-400 font-medium">Customer Message</span>
                <p className="text-zinc-200 mt-1 whitespace-pre-wrap leading-relaxed">
                  {selectedLead.message || "No specific comments written."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-zinc-400 text-[11px]">
                <div>
                  <span className="text-zinc-500">Submitted:</span>{" "}
                  {new Date(selectedLead.createdAt).toLocaleString("en-PK")}
                </div>
                <div>
                  <span className="text-zinc-500">Source:</span> {selectedLead.source || "Website"}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <a
                  href={getWhatsAppLink(selectedLead.phone, selectedLead.name, selectedLead.unitType)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] py-2.5 text-xs font-semibold text-black transition"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Reply via WhatsApp</span>
                </a>

                <button
                  onClick={() => setSelectedLead(null)}
                  className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs text-zinc-300 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* MODAL 2: ADD LEAD MANUALLY */}
      {/* -------------------------------------------------------------------- */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#12141a] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Plus className="h-4 w-4 text-[#d5b45f]" />
                <h3 className="text-base font-semibold text-white">Add Walk-In / Phone Lead</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  placeholder="e.g. Tariq Mehmood"
                  className="w-full rounded-xl border border-white/10 bg-[#171922] p-2.5 text-white focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                  placeholder="e.g. 0300 1234567"
                  className="w-full rounded-xl border border-white/10 bg-[#171922] p-2.5 text-white focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  placeholder="customer@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#171922] p-2.5 text-white focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Interested Unit</label>
                <select
                  value={newLead.unitType}
                  onChange={(e) => setNewLead({ ...newLead, unitType: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#171922] p-2.5 text-white focus:border-[#d5b45f] focus:outline-none"
                >
                  <option value="Commercial Retail Showroom (Ground + Mezzanine)">
                    Commercial Retail Showroom (Ground + Mezzanine)
                  </option>
                  <option value="Executive Luxury Apartment (1-Bed / 2-Bed)">
                    Executive Luxury Apartment (1-Bed / 2-Bed)
                  </option>
                  <option value="Food Court & Rooftop Dining Space">
                    Food Court & Rooftop Dining Space
                  </option>
                  <option value="Corporate Office Suite">Corporate Office Suite</option>
                  <option value="General Investment Inquiry">General Investment Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Initial Status</label>
                <select
                  value={newLead.status}
                  onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#171922] p-2.5 text-white focus:border-[#d5b45f] focus:outline-none"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Follow Up">Follow Up</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Booked">Booked</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Notes / Requirement</label>
                <textarea
                  rows={2}
                  value={newLead.message}
                  onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                  placeholder="Client visited sales desk looking for ground floor shop..."
                  className="w-full rounded-xl border border-white/10 bg-[#171922] p-2.5 text-white focus:border-[#d5b45f] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingNewLead}
                  className="rounded-xl bg-[#d5b45f] hover:bg-[#e2c374] px-5 py-2 font-semibold text-black transition cursor-pointer"
                >
                  {isSubmittingNewLead ? "Saving..." : "Save Lead"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* MODAL 3: DELETE LEAD CONFIRMATION */}
      {/* -------------------------------------------------------------------- */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl border border-red-500/30 bg-[#151214] p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-3 text-red-400">
              <AlertCircle className="h-6 w-6" />
              <h3 className="text-base font-semibold text-white">Delete Lead?</h3>
            </div>
            <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
              Are you sure you want to delete this customer inquiry? This action removes the record permanently from the database.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteLead(deleteConfirmId)}
                className="rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
