"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  Download,
  ExternalLink,
  FileText,
  Film,
  Globe,
  Image as ImageIcon,
  Inbox,
  Layers,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  AIVideoItem,
  AgencySnapshot,
  BlogPostItem,
  CompanyStat,
  EnquiryItem,
  EnquiryStatus,
  MediaAsset,
  PageContent,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  ServiceTheme,
  SiteSettings,
  TestimonialItem,
} from "@/types/agency";

type AdminTab =
  | "enquiries"
  | "services"
  | "projects"
  | "blog"
  | "ai-videos"
  | "testimonials"
  | "stats"
  | "media"
  | "content"
  | "settings";

const TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "services", label: "Services", icon: Layers },
  { id: "projects", label: "Portfolio", icon: Briefcase },
  { id: "blog", label: "Blog Posts", icon: BookOpen },
  { id: "ai-videos", label: "AI Videos", icon: Film },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "stats", label: "Statistics", icon: BarChart3 },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "content", label: "Pages & SEO", icon: FileText },
  { id: "settings", label: "Company & Socials", icon: Globe },
];

const ENQUIRY_STATUSES: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In Progress" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Web Development",
  "App Development",
  "E-Commerce",
  "Software",
  "Digital Marketing",
  "SEO",
  "AI Videos",
];

const SERVICE_THEMES: ServiceTheme[] = [
  "white",
  "grey",
  "orange",
  "black",
  "pearl",
  "lavender",
  "peach",
  "navy",
  "indigo",
  "purple",
];

export function AdminDashboardClient({
  adminEmail,
  initialSnapshot,
  initialEnquiries,
}: {
  adminEmail: string;
  initialSnapshot: AgencySnapshot;
  initialEnquiries: EnquiryItem[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("enquiries");
  const [toast, setToast] = useState<string>("");

  const [settings, setSettings] = useState<SiteSettings>(
    initialSnapshot.settings
  );
  const [stats, setStats] = useState<CompanyStat[]>(initialSnapshot.stats);
  const [services, setServices] = useState<ServiceItem[]>(
    initialSnapshot.services
  );
  const [projects, setProjects] = useState<ProjectItem[]>(
    initialSnapshot.projects
  );
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>(
    initialSnapshot.blogPosts || []
  );
  const [aiVideos, setAIVideos] = useState<AIVideoItem[]>(
    initialSnapshot.aiVideos || []
  );
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(
    initialSnapshot.testimonials
  );
  const [media, setMedia] = useState<MediaAsset[]>(initialSnapshot.media);
  const [pages, setPages] = useState<PageContent[]>(initialSnapshot.pages);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);

  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");

  const [editingService, setEditingService] = useState<ServiceItem | null>(
    null
  );
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );
  const [editingPost, setEditingPost] = useState<BlogPostItem | null>(null);
  const [editingVideo, setEditingVideo] = useState<AIVideoItem | null>(null);
  const [editingTestimonial, setEditingTestimonial] =
    useState<TestimonialItem | null>(null);
  const [editingStat, setEditingStat] = useState<CompanyStat | null>(null);

  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Portfolio");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- ENQUIRIES ---
  const updateEnquiryRow = async (
    id: string,
    patch: { status?: EnquiryStatus; notes?: string }
  ) => {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? data.enquiry : e))
      );
      notify("Enquiry updated");
    }
  };

  const removeEnquiry = async (id: string) => {
    const res = await fetch(`/api/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      notify("Enquiry deleted");
    }
  };

  const exportLeadsCsv = () => {
    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Phone",
      "Company",
      "Business Category",
      "Services",
      "Budget",
      "Status",
      "Notes",
      "Created At",
    ];
    const escape = (val: string) => `"${(val || "").replace(/"/g, '""')}"`;
    const rows = enquiries.map((e) =>
      [
        e.id,
        e.fullName,
        e.email,
        e.phone,
        e.company,
        e.businessCategory,
        e.service,
        e.budget,
        e.status,
        e.notes,
        e.createdAt,
      ]
        .map(escape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `webteamservices-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    notify("Leads exported to CSV");
  };

  // --- BLOG POSTS ---
  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    const res = await fetch("/api/admin/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingPost),
    });
    if (res.ok) {
      const { post } = await res.json();
      setBlogPosts((prev) => {
        const exists = prev.some((p) => p.id === post.id);
        return exists
          ? prev.map((p) => (p.id === post.id ? post : p))
          : [post, ...prev];
      });
      setEditingPost(null);
      notify("Blog post saved");
    } else {
      notify("Error saving blog post — check fields");
    }
  };

  const removePost = async (id: string) => {
    const res = await fetch(
      `/api/admin/posts?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setBlogPosts((prev) => prev.filter((p) => p.id !== id));
      notify("Blog post deleted");
    }
  };

  // --- SERVICES ---
  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingService),
    });
    if (res.ok) {
      const { service } = await res.json();
      setServices((prev) => {
        const exists = prev.some((s) => s.id === service.id);
        return exists
          ? prev.map((s) => (s.id === service.id ? service : s))
          : [...prev, service];
      });
      setEditingService(null);
      notify("Service saved");
    } else {
      notify("Error saving service — check fields");
    }
  };

  const removeService = async (id: string) => {
    const res = await fetch(
      `/api/admin/services?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify("Service deleted");
    }
  };

  // --- PROJECTS ---
  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingProject),
    });
    if (res.ok) {
      const { project } = await res.json();
      setProjects((prev) => {
        const exists = prev.some((p) => p.id === project.id);
        return exists
          ? prev.map((p) => (p.id === project.id ? project : p))
          : [...prev, project];
      });
      setEditingProject(null);
      notify("Project saved");
    } else {
      notify("Error saving project — check required fields");
    }
  };

  const removeProject = async (id: string) => {
    const res = await fetch(
      `/api/admin/projects?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("Project deleted");
    }
  };

  // --- AI VIDEOS ---
  const saveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo) return;
    const res = await fetch("/api/admin/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingVideo),
    });
    if (res.ok) {
      const { aiVideo } = await res.json();
      setAIVideos((prev) => {
        const exists = prev.some((v) => v.id === aiVideo.id);
        return exists
          ? prev.map((v) => (v.id === aiVideo.id ? aiVideo : v))
          : [...prev, aiVideo];
      });
      setEditingVideo(null);
      notify("AI Video item saved");
    } else {
      notify("Error saving AI video");
    }
  };

  const removeVideo = async (id: string) => {
    const res = await fetch(`/api/admin/videos?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAIVideos((prev) => prev.filter((v) => v.id !== id));
      notify("AI Video deleted");
    }
  };

  // --- TESTIMONIALS ---
  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingTestimonial),
    });
    if (res.ok) {
      const { testimonial } = await res.json();
      setTestimonials((prev) => {
        const exists = prev.some((t) => t.id === testimonial.id);
        return exists
          ? prev.map((t) => (t.id === testimonial.id ? testimonial : t))
          : [...prev, testimonial];
      });
      setEditingTestimonial(null);
      notify("Testimonial saved");
    }
  };

  const removeTestimonial = async (id: string) => {
    const res = await fetch(
      `/api/admin/testimonials?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      notify("Testimonial deleted");
    }
  };

  // --- STATS ---
  const saveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStat) return;
    const res = await fetch("/api/admin/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingStat),
    });
    if (res.ok) {
      const { stat } = await res.json();
      setStats((prev) => {
        const exists = prev.some((s) => s.id === stat.id);
        return exists
          ? prev.map((s) => (s.id === stat.id ? stat : s))
          : [...prev, stat];
      });
      setEditingStat(null);
      notify("Statistic saved");
    }
  };

  const removeStat = async (id: string) => {
    const res = await fetch(`/api/admin/stats?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setStats((prev) => prev.filter((s) => s.id !== id));
      notify("Statistic removed");
    }
  };

  // --- MEDIA ---
  const uploadMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadFile) {
      const fd = new FormData();
      fd.append("file", uploadFile);
      fd.append("title", uploadTitle || uploadFile.name);
      fd.append("category", uploadCategory);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      if (res.ok) {
        const { asset } = await res.json();
        setMedia((prev) => [asset, ...prev]);
        setUploadTitle("");
        setUploadFile(null);
        notify("Media uploaded");
      } else {
        notify("Upload failed");
      }
      return;
    }

    if (externalUrl) {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: uploadTitle || "External Media",
          url: externalUrl,
          category: uploadCategory,
          type:
            externalUrl.endsWith(".mp4") || externalUrl.endsWith(".webm")
              ? "video"
              : "image",
        }),
      });
      if (res.ok) {
        const { asset } = await res.json();
        setMedia((prev) => [asset, ...prev]);
        setExternalUrl("");
        setUploadTitle("");
        notify("External asset registered");
      }
    }
  };

  const removeMedia = async (id: string) => {
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMedia((prev) => prev.filter((m) => m.id !== id));
      notify("Media removed");
    }
  };

  // --- PAGES & SETTINGS ---
  const savePage = async (page: PageContent) => {
    const res = await fetch("/api/admin/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(page),
    });
    if (res.ok) {
      const { page: saved } = await res.json();
      setPages((prev) => prev.map((p) => (p.slug === saved.slug ? saved : p)));
      notify(`Updated "${saved.title}" SEO & copy`);
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      const { settings: saved } = await res.json();
      setSettings(saved);
      notify("Company settings saved");
    } else {
      notify("Failed to save settings — check email/fields");
    }
  };

  const filteredEnquiries =
    statusFilter === "all"
      ? enquiries
      : enquiries.filter((e) => e.status === statusFilter);

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#080808]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-semibold tracking-tight text-white">
              {settings.agencyName}
            </span>
            <span className="rounded-full bg-[#FF5100]/25 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#FF7020]">
              Admin CMS
            </span>
            <span className="hidden md:inline text-xs text-[#A1A1A1]">
              {adminEmail}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white hover:text-[#080808]"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5100] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF7020]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {toast ? (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#080C26] px-5 py-3 text-xs font-semibold text-white shadow-xl border border-[#4868FF]/50">
          <Check className="h-4 w-4 text-[#FFE2B5]" />
          <span>{toast}</span>
        </div>
      ) : null}

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Sidebar */}
        <aside className="mb-8 lg:col-span-3 lg:mb-0">
          <nav className="flex flex-wrap gap-2 lg:flex-col rounded-3xl bg-white p-3 border border-[#17171C]/10 shadow-sm">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#080C26] text-white"
                      : "text-[#17171C]/80 hover:bg-[#E5E0F2]/50"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{t.label}</span>
                  </span>
                  {t.id === "enquiries" ? (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] ${
                        active
                          ? "bg-[#4868FF] text-white"
                          : "bg-[#E5E0F2] text-[#5145CD]"
                      }`}
                    >
                      {enquiries.length}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9 space-y-6">
          {/* 1. ENQUIRIES */}
          {tab === "enquiries" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <div>
                  <h1 className="font-display text-2xl font-medium">
                    Client Enquiries
                  </h1>
                  <p className="text-xs text-[#17171C]/65">
                    Statuses: New, Contacted, In Progress, Converted, Closed.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={exportLeadsCsv}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5100] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#FF7020]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter("all")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      statusFilter === "all"
                        ? "bg-[#080808] text-white"
                        : "bg-[#F5F5F5] text-[#080808]/75"
                    }`}
                  >
                    All
                  </button>
                  {ENQUIRY_STATUSES.map((st) => (
                    <button
                      key={st.value}
                      type="button"
                      onClick={() => setStatusFilter(st.value)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        statusFilter === st.value
                          ? "bg-[#080C26] text-white"
                          : "bg-[#F8F7FA] text-[#17171C]/75"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredEnquiries.length === 0 ? (
                <div className="rounded-3xl bg-white p-12 text-center text-sm text-[#17171C]/60 border border-[#17171C]/10">
                  No enquiries in this status filter yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredEnquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="rounded-3xl bg-white p-6 border border-[#17171C]/10 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#17171C]/10 pb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-display text-xl font-medium">
                              {enq.fullName}
                            </h2>
                            {enq.company ? (
                              <span className="rounded-full bg-[#E5E0F2] px-2.5 py-0.5 text-[11px] font-medium text-[#5145CD]">
                                {enq.company}
                              </span>
                            ) : null}
                            {enq.businessCategory ? (
                              <span className="rounded-full bg-[#F5D6C4]/60 px-2.5 py-0.5 text-[11px] font-medium text-[#17171C]">
                                {enq.businessCategory}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-xs text-[#17171C]/70">
                            {enq.email} · {enq.phone} ·{" "}
                            {new Date(enq.createdAt).toLocaleString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiryRow(enq.id, {
                                status: e.target.value as EnquiryStatus,
                              })
                            }
                            className="rounded-full border border-[#17171C]/15 bg-[#F8F7FA] px-3.5 py-1.5 text-xs font-semibold"
                          >
                            {ENQUIRY_STATUSES.map((s) => (
                              <option key={s.value} value={s.value}>
                                {s.label}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => removeEnquiry(enq.id)}
                            aria-label="Delete enquiry"
                            className="rounded-full border border-[#17171C]/15 p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="rounded-full bg-[#080C26] px-3 py-1 text-white">
                          Services: {enq.service}
                        </span>
                        <span className="rounded-full bg-[#E5E0F2] px-3 py-1 font-medium text-[#5145CD]">
                          Budget: {enq.budget}
                        </span>
                      </div>

                      <p className="rounded-2xl bg-[#F8F7FA] p-4 text-sm text-[#17171C]/85">
                        {enq.description}
                      </p>

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          defaultValue={enq.notes}
                          placeholder="Internal follow-up notes..."
                          onBlur={(e) => {
                            if (e.target.value !== enq.notes) {
                              updateEnquiryRow(enq.id, {
                                notes: e.target.value,
                              });
                            }
                          }}
                          className="flex-1 rounded-2xl border border-[#17171C]/15 px-4 py-2.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {/* 2. SERVICES */}
          {tab === "services" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <h1 className="font-display text-2xl font-medium">
                  Services ({services.length})
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingService({
                      id: "",
                      slug: "new-service",
                      number: `0${services.length + 1}`,
                      title: "New Digital Service",
                      headline: "Headline Goes Here.",
                      shortDesc: "Concise service summary.",
                      fullDesc:
                        "Detailed description of architecture, workflow, and deliverables.",
                      ctaLabel: "Explore Service",
                      iconName: "Globe",
                      colorTheme: "pearl",
                      features: ["Capability 1", "Capability 2"],
                      deliverables: ["Deliverable 1"],
                      techStack: ["Next.js", "TypeScript"],
                      timeline: "4–6 Weeks",
                      startingPrice: "Custom Scope",
                      sortOrder: services.length + 1,
                      isFeatured: true,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5145CD]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Service</span>
                </button>
              </div>

              {editingService ? (
                <form
                  onSubmit={saveService}
                  className="rounded-3xl bg-white p-6 border border-[#5145CD] space-y-4"
                >
                  <h2 className="font-display text-xl font-medium">
                    {editingService.id ? "Edit Service" : "Create Service"}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      value={editingService.title}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          title: e.target.value,
                        })
                      }
                      placeholder="Service Title"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingService.slug}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          slug: e.target.value,
                        })
                      }
                      placeholder="URL Slug"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={editingService.colorTheme}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          colorTheme: e.target.value as ServiceTheme,
                        })
                      }
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    >
                      {SERVICE_THEMES.map((th) => (
                        <option key={th} value={th}>
                          Theme: {th}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    value={editingService.headline}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        headline: e.target.value,
                      })
                    }
                    placeholder="Hero Headline"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={2}
                    required
                    value={editingService.shortDesc}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        shortDesc: e.target.value,
                      })
                    }
                    placeholder="Short Description"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={3}
                    required
                    value={editingService.fullDesc}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        fullDesc: e.target.value,
                      })
                    }
                    placeholder="Full Description"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      value={editingService.features.join(", ")}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          features: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder="Features (comma separated)"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      value={editingService.techStack.join(", ")}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          techStack: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder="Tech Stack (comma separated)"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Service</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingService(null)}
                      className="rounded-full border border-[#17171C]/15 px-5 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {services.map((srv) => (
                  <div
                    key={srv.id}
                    className="rounded-3xl bg-white p-5 border border-[#17171C]/10 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#5145CD]">
                        {srv.number} · {srv.colorTheme}
                      </span>
                      <h3 className="font-display text-xl font-medium mt-1">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-[#17171C]/70 mt-1">
                        {srv.shortDesc}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingService(srv)}
                        className="rounded-full border border-[#17171C]/15 px-4 py-1.5 text-xs font-semibold hover:bg-[#080C26] hover:text-white"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removeService(srv.id)}
                        className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 3. PORTFOLIO PROJECTS */}
          {tab === "projects" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <h1 className="font-display text-2xl font-medium">
                  Portfolio Projects ({projects.length})
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProject({
                      id: "",
                      slug: `project-${Date.now().toString().slice(-4)}`,
                      title: "New Showcase Project",
                      client: "WEBTEAMSERVICES Studio",
                      category: "Web Development",
                      year: "2026",
                      isDemonstration: true,
                      shortDesc: "Interactive project description.",
                      challenge: "Client requirements and goals.",
                      solution: "Design approach and technical architecture.",
                      outcome: "Summary of launch or demonstration capability.",
                      metrics: [],
                      imageUrl: "/images/project-3d.svg",
                      hoverVideoUrl: "",
                      galleryImages: ["/images/project-3d.svg"],
                      beforeImageUrl: "",
                      afterImageUrl: "",
                      beforeLabel: "Before",
                      afterLabel: "After",
                      liveUrl: "",
                      tags: ["Next.js", "Three.js"],
                      isFeatured: true,
                      sortOrder: projects.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5145CD]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {editingProject ? (
                <form
                  onSubmit={saveProject}
                  className="rounded-3xl bg-white p-6 border border-[#5145CD] space-y-4"
                >
                  <h2 className="font-display text-xl font-medium">
                    {editingProject.id ? "Edit Project" : "New Project"}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          title: e.target.value,
                        })
                      }
                      placeholder="Project Title"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingProject.slug}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          slug: e.target.value,
                        })
                      }
                      placeholder="Slug"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value as ProjectCategory,
                        })
                      }
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      value={editingProject.client}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          client: e.target.value,
                        })
                      }
                      placeholder="Client Name"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingProject.imageUrl}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          imageUrl: e.target.value,
                        })
                      }
                      placeholder="Image URL"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <label className="flex items-center gap-2 text-xs font-medium px-2">
                      <input
                        type="checkbox"
                        checked={editingProject.isDemonstration}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            isDemonstration: e.target.checked,
                          })
                        }
                      />
                      <span>Label as Demonstration Project</span>
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={editingProject.shortDesc}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        shortDesc: e.target.value,
                      })
                    }
                    placeholder="Short Description"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <textarea
                      rows={2}
                      required
                      value={editingProject.challenge}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          challenge: e.target.value,
                        })
                      }
                      placeholder="Client Requirements"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <textarea
                      rows={2}
                      required
                      value={editingProject.solution}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          solution: e.target.value,
                        })
                      }
                      placeholder="Design Approach"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <textarea
                      rows={2}
                      required
                      value={editingProject.outcome}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          outcome: e.target.value,
                        })
                      }
                      placeholder="Outcome"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Project</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="rounded-full border border-[#17171C]/15 px-5 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-3xl bg-white p-5 border border-[#17171C]/10 flex gap-4 items-center"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-20 w-24 rounded-2xl object-cover shrink-0 bg-[#080C26]"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#5145CD]">
                        {p.category}{" "}
                        {p.isDemonstration ? "· Demonstration" : ""}
                      </span>
                      <h3 className="font-display text-lg font-medium truncate">
                        {p.title}
                      </h3>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingProject(p)}
                          className="rounded-full border border-[#17171C]/15 px-3.5 py-1 text-xs font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => removeProject(p.id)}
                          className="rounded-full border border-red-200 px-3.5 py-1 text-xs font-semibold text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 3B. BLOG POSTS */}
          {tab === "blog" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-3xl bg-white p-6 border border-[#080808]/10">
                <h1 className="font-display text-2xl font-medium">
                  Blog Posts ({blogPosts.length})
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingPost({
                      id: "",
                      slug: "new-article",
                      title: "New Engineering Article",
                      category: "Web Development",
                      excerpt:
                        "Concise summary of the article for blog listings and SEO.",
                      content:
                        "Write the full article body here.\n\nUse blank lines to separate paragraphs.",
                      coverImage: "/images/project-corporate-web.svg",
                      author: "WEBTEAMSERVICES Editorial",
                      readTime: "4 min read",
                      publishedAt: new Date().toISOString(),
                      isPublished: true,
                      tags: ["Next.js", "Engineering"],
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#FF7020]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Publish Post</span>
                </button>
              </div>

              {editingPost ? (
                <form
                  onSubmit={savePost}
                  className="rounded-3xl bg-white p-6 border border-[#FF5100] space-y-4"
                >
                  <h2 className="font-display text-xl font-medium">
                    {editingPost.id ? "Edit Blog Post" : "Create Blog Post"}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      value={editingPost.title}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          title: e.target.value,
                        })
                      }
                      placeholder="Article Title"
                      className="rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingPost.slug}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          slug: e.target.value,
                        })
                      }
                      placeholder="URL Slug"
                      className="rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingPost.category}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          category: e.target.value,
                        })
                      }
                      placeholder="Category"
                      className="rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      value={editingPost.coverImage}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          coverImage: e.target.value,
                        })
                      }
                      placeholder="Cover Image URL"
                      className="rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      value={editingPost.readTime}
                      onChange={(e) =>
                        setEditingPost({
                          ...editingPost,
                          readTime: e.target.value,
                        })
                      }
                      placeholder="Read Time (e.g. 4 min read)"
                      className="rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                    />
                    <label className="flex items-center gap-2 text-xs font-medium px-2">
                      <input
                        type="checkbox"
                        checked={editingPost.isPublished}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            isPublished: e.target.checked,
                          })
                        }
                      />
                      <span>Published on Website</span>
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={editingPost.excerpt}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        excerpt: e.target.value,
                      })
                    }
                    placeholder="Article Excerpt"
                    className="w-full rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={6}
                    required
                    value={editingPost.content}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        content: e.target.value,
                      })
                    }
                    placeholder="Full Article Content"
                    className="w-full rounded-xl border border-[#080808]/15 px-3.5 py-2.5 text-sm"
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5100] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Article</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingPost(null)}
                      className="rounded-full border border-[#080808]/15 px-5 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-3xl bg-white p-5 border border-[#080808]/10 flex gap-4 items-center"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-20 w-24 rounded-2xl object-cover shrink-0 bg-[#080808]"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#FF5100]">
                        {post.category} · {post.isPublished ? "Published" : "Draft"}
                      </span>
                      <h3 className="font-display text-lg font-medium truncate">
                        {post.title}
                      </h3>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPost(post)}
                          className="rounded-full border border-[#080808]/15 px-3.5 py-1 text-xs font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => removePost(post.id)}
                          className="rounded-full border border-red-200 px-3.5 py-1 text-xs font-semibold text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 4. AI VIDEOS */}
          {tab === "ai-videos" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <h1 className="font-display text-2xl font-medium">
                  AI Video Gallery ({aiVideos.length})
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingVideo({
                      id: "",
                      title: "New AI Video Showcase",
                      category: "Product Advertisement",
                      language: "Telugu · Hindi · English",
                      duration: "0:30",
                      thumbnailUrl: "/images/project-3d.svg",
                      videoUrl: "",
                      description:
                        "AI video concept demonstrating multilingual voiceover and product lighting.",
                      isDemonstration: true,
                      isFeatured: true,
                      sortOrder: aiVideos.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5145CD]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add AI Video</span>
                </button>
              </div>

              {editingVideo ? (
                <form
                  onSubmit={saveVideo}
                  className="rounded-3xl bg-white p-6 border border-[#5145CD] space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      value={editingVideo.title}
                      onChange={(e) =>
                        setEditingVideo({
                          ...editingVideo,
                          title: e.target.value,
                        })
                      }
                      placeholder="Video Title"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingVideo.category}
                      onChange={(e) =>
                        setEditingVideo({
                          ...editingVideo,
                          category: e.target.value,
                        })
                      }
                      placeholder="Category (e.g. AI Spokesperson Video)"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingVideo.language}
                      onChange={(e) =>
                        setEditingVideo({
                          ...editingVideo,
                          language: e.target.value,
                        })
                      }
                      placeholder="Languages (e.g. Telugu, Hindi, English)"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      value={editingVideo.duration}
                      onChange={(e) =>
                        setEditingVideo({
                          ...editingVideo,
                          duration: e.target.value,
                        })
                      }
                      placeholder="Duration (e.g. 0:45)"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingVideo.thumbnailUrl}
                      onChange={(e) =>
                        setEditingVideo({
                          ...editingVideo,
                          thumbnailUrl: e.target.value,
                        })
                      }
                      placeholder="Thumbnail URL"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      value={editingVideo.videoUrl}
                      onChange={(e) =>
                        setEditingVideo({
                          ...editingVideo,
                          videoUrl: e.target.value,
                        })
                      }
                      placeholder="Optional MP4/WebM Video URL"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={editingVideo.description}
                    onChange={(e) =>
                      setEditingVideo({
                        ...editingVideo,
                        description: e.target.value,
                      })
                    }
                    placeholder="Video description"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-[#080C26] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      Save AI Video
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingVideo(null)}
                      className="rounded-full border border-[#17171C]/15 px-5 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {aiVideos.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-3xl bg-white p-5 border border-[#17171C]/10 space-y-2"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#5145CD]">
                      {v.category} · {v.language}
                    </span>
                    <h3 className="font-display text-lg font-medium">
                      {v.title}
                    </h3>
                    <p className="text-xs text-[#17171C]/70">{v.description}</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingVideo(v)}
                        className="rounded-full border border-[#17171C]/15 px-3.5 py-1 text-xs font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removeVideo(v.id)}
                        className="rounded-full border border-red-200 px-3.5 py-1 text-xs font-semibold text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 5. TESTIMONIALS */}
          {tab === "testimonials" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <div>
                  <h1 className="font-display text-2xl font-medium">
                    Verified Testimonials ({testimonials.length})
                  </h1>
                  <p className="text-xs text-[#17171C]/65">
                    Add only genuine, verified client feedback.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingTestimonial({
                      id: "",
                      clientName: "",
                      role: "",
                      company: "",
                      quote: "",
                      imageUrl: "/images/portrait-1.svg",
                      projectCategory: "Website Development",
                      projectSlug: "",
                      isFeatured: true,
                      sortOrder: testimonials.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Verified Testimonial</span>
                </button>
              </div>

              {editingTestimonial ? (
                <form
                  onSubmit={saveTestimonial}
                  className="rounded-3xl bg-white p-6 border border-[#5145CD] space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      value={editingTestimonial.clientName}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          clientName: e.target.value,
                        })
                      }
                      placeholder="Verified Client Name"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingTestimonial.company}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          company: e.target.value,
                        })
                      }
                      placeholder="Company Name"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingTestimonial.role}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          role: e.target.value,
                        })
                      }
                      placeholder="Role / Designation"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={editingTestimonial.projectCategory}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          projectCategory: e.target.value,
                        })
                      }
                      placeholder="Project Category"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <input
                    required
                    value={editingTestimonial.imageUrl}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        imageUrl: e.target.value,
                      })
                    }
                    placeholder="Client Photo URL"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={3}
                    required
                    value={editingTestimonial.quote}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        quote: e.target.value,
                      })
                    }
                    placeholder="Verified Client Feedback"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-[#080C26] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      Save Testimonial
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial(null)}
                      className="rounded-full border border-[#17171C]/15 px-5 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-3xl bg-white p-5 border border-[#17171C]/10 space-y-3"
                  >
                    <p className="text-sm italic text-[#17171C]/80">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold">{t.clientName}</span> ·{" "}
                        {t.company}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeTestimonial(t.id)}
                        className="text-red-600 font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 6. STATS */}
          {tab === "stats" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <h1 className="font-display text-2xl font-medium">
                  Company Statistics ({stats.length})
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    setEditingStat({
                      id: "",
                      label: "New Metric",
                      value: 1,
                      suffix: "+",
                      prefix: "",
                      description: "Factual company highlight",
                      sortOrder: stats.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Metric</span>
                </button>
              </div>

              {editingStat ? (
                <form
                  onSubmit={saveStat}
                  className="rounded-3xl bg-white p-6 border border-[#5145CD] space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <input
                      required
                      value={editingStat.label}
                      onChange={(e) =>
                        setEditingStat({ ...editingStat, label: e.target.value })
                      }
                      placeholder="Label"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm sm:col-span-2"
                    />
                    <input
                      type="number"
                      required
                      value={editingStat.value}
                      onChange={(e) =>
                        setEditingStat({
                          ...editingStat,
                          value: Number(e.target.value),
                        })
                      }
                      placeholder="Value"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      value={editingStat.suffix}
                      onChange={(e) =>
                        setEditingStat({ ...editingStat, suffix: e.target.value })
                      }
                      placeholder="Suffix (+)"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-[#080C26] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      Save Metric
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingStat(null)}
                      className="rounded-full border border-[#17171C]/15 px-5 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-3xl bg-white p-5 border border-[#17171C]/10 space-y-2"
                  >
                    <div className="font-display text-3xl font-medium text-[#5145CD]">
                      {s.prefix}
                      {s.value}
                      {s.suffix}
                    </div>
                    <div className="text-xs font-semibold">{s.label}</div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingStat(s)}
                        className="text-xs font-semibold text-[#5145CD]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removeStat(s.id)}
                        className="text-xs font-semibold text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 7. MEDIA LIBRARY */}
          {tab === "media" ? (
            <div className="space-y-6">
              <form
                onSubmit={uploadMedia}
                className="rounded-3xl bg-white p-6 border border-[#17171C]/10 space-y-4"
              >
                <h1 className="font-display text-2xl font-medium">
                  Media Library (Images &amp; Videos)
                </h1>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="Asset title"
                    className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value)}
                    placeholder="Category"
                    className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                    className="rounded-xl border border-[#17171C]/15 px-3 py-2 text-xs"
                  />
                </div>
                <input
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="Or paste image/video URL"
                  className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-6 py-2.5 text-xs font-semibold text-white"
                >
                  <Upload className="h-4 w-4" />
                  <span>Save Asset</span>
                </button>
              </form>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {media.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-3xl bg-white p-4 border border-[#17171C]/10 space-y-2"
                  >
                    <img
                      src={m.url}
                      alt={m.altText || m.title}
                      className="aspect-[16/10] w-full rounded-2xl object-cover bg-[#080C26]"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold truncate">{m.title}</span>
                      <button
                        type="button"
                        onClick={() => removeMedia(m.id)}
                        className="text-red-600 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 8. PAGES & SEO */}
          {tab === "content" ? (
            <div className="space-y-5">
              <div className="rounded-3xl bg-white p-6 border border-[#17171C]/10">
                <h1 className="font-display text-2xl font-medium">
                  Website Content &amp; SEO Settings
                </h1>
              </div>

              {pages.map((p) => (
                <div
                  key={p.slug}
                  className="rounded-3xl bg-white p-6 border border-[#17171C]/10 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-medium">
                      {p.title} (/{p.slug === "home" ? "" : p.slug})
                    </h2>
                    <button
                      type="button"
                      onClick={() => savePage(p)}
                      className="rounded-full bg-[#080C26] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Save Page
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      value={p.headline}
                      onChange={(e) =>
                        setPages((prev) =>
                          prev.map((item) =>
                            item.slug === p.slug
                              ? { ...item, headline: e.target.value }
                              : item
                          )
                        )
                      }
                      placeholder="Headline"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      value={p.seoTitle}
                      onChange={(e) =>
                        setPages((prev) =>
                          prev.map((item) =>
                            item.slug === p.slug
                              ? { ...item, seoTitle: e.target.value }
                              : item
                          )
                        )
                      }
                      placeholder="SEO Title"
                      className="rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={p.seoDescription}
                    onChange={(e) =>
                      setPages((prev) =>
                        prev.map((item) =>
                          item.slug === p.slug
                            ? { ...item, seoDescription: e.target.value }
                            : item
                        )
                      )
                    }
                    placeholder="SEO Meta Description"
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </div>
              ))}
            </div>
          ) : null}

          {/* 9. COMPANY & SOCIAL SETTINGS */}
          {tab === "settings" ? (
            <form
              onSubmit={saveSettings}
              className="rounded-3xl bg-white p-6 sm:p-8 border border-[#17171C]/10 space-y-6"
            >
              <h1 className="font-display text-2xl font-medium">
                Company Information, Contact Details &amp; Socials
              </h1>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-medium">
                  <span>Company Name</span>
                  <input
                    required
                    value={settings.agencyName}
                    onChange={(e) =>
                      setSettings({ ...settings, agencyName: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Primary Tagline</span>
                  <input
                    required
                    value={settings.tagline}
                    onChange={(e) =>
                      setSettings({ ...settings, tagline: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Secondary Tagline</span>
                  <input
                    required
                    value={settings.secondaryTagline}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        secondaryTagline: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Contact Email</span>
                  <input
                    required
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, contactEmail: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Phone Number</span>
                  <input
                    required
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>WhatsApp Number (digits with country code)</span>
                  <input
                    required
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        whatsappNumber: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium sm:col-span-2">
                  <span>Office Address</span>
                  <input
                    required
                    value={settings.officeAddress}
                    onChange={(e) =>
                      setSettings({ ...settings, officeAddress: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>City</span>
                  <input
                    required
                    value={settings.city}
                    onChange={(e) =>
                      setSettings({ ...settings, city: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>State</span>
                  <input
                    required
                    value={settings.state}
                    onChange={(e) =>
                      setSettings({ ...settings, state: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2.5 text-sm"
                  />
                </label>
              </div>

              <div className="space-y-3 border-t border-[#17171C]/10 pt-5">
                <h2 className="font-display text-lg font-medium">
                  Social Media Links
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    Object.keys(settings.socialLinks) as Array<
                      keyof SiteSettings["socialLinks"]
                    >
                  ).map((key) => (
                    <label
                      key={key}
                      className="space-y-1 text-xs font-medium capitalize"
                    >
                      <span>{key}</span>
                      <input
                        value={settings.socialLinks[key] || ""}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            socialLinks: {
                              ...settings.socialLinks,
                              [key]: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-xl border border-[#17171C]/15 px-3.5 py-2 text-sm"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#080C26] px-7 py-3 text-xs font-semibold text-white hover:bg-[#5145CD]"
              >
                <Save className="h-4 w-4" />
                <span>Save All Settings</span>
              </button>
            </form>
          ) : null}
        </main>
      </div>
    </div>
  );
}
