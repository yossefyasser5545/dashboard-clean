import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect, useMemo } from "react";
import { Eye } from "lucide-react";
import { C as Card, b as CardHeader, a as CardContent } from "./card-CVDnmg2p.js";
import { S as SearchInput, T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, P as Pagination } from "./Pagination-DV3KxdKL.js";
import { B as Button } from "./button-DjOZMqFS.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CUSP6kj8.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogDescription } from "./dialog-DNrxlBog.js";
import { u as useI18n } from "./router-DyLYbeIZ.js";
import "./input-D_U8fI25.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-select";
import "@radix-ui/react-dialog";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "sonner";
const PAGE_SIZE = 8;
const normalizeStatus = (status) => {
  const map = {
    pending: "pending",
    approved: "approved",
    rejected: "rejected",
    archived: "archived",
    جديد: "pending",
    موافق_عليه: "approved",
    مرفوض: "rejected",
    مؤرشف: "archived"
  };
  return map[status] ?? "pending";
};
function AgentsPage() {
  const {
    t
  } = useI18n();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [agentRequests, setAgentRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(null);
  useEffect(() => {
    fetchAgents();
  }, []);
  const fetchAgents = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch("https://ba7ary.draconiccode.com/public/api/agent-requests", {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: token ? `Bearer ${token}` : ""
        }
      });
      if (!response.ok) {
        throw new Error("Failed to fetch agent requests");
      }
      const data = await response.json();
      setAgentRequests(Array.isArray(data) ? data : data.data || []);
    } catch (error) {
      console.error("Error fetching agent requests:", error);
    } finally {
      setLoading(false);
    }
  };
  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://ba7ary.draconiccode.com/public/api/agent-requests/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: token ? `Bearer ${token}` : ""
        },
        body: JSON.stringify({
          status
        })
      });
      if (!res.ok) throw new Error("Failed to update status");
      setAgentRequests((prev) => prev.map((q) => q.id === id ? {
        ...q,
        status
      } : q));
      if (active?.id === id) {
        setActive({
          ...active,
          status
        });
      }
    } catch (err) {
      console.error(err);
    }
  };
  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();
    return agentRequests.filter((q) => {
      if (statusFilter !== "all" && normalizeStatus(q.status) !== statusFilter) {
        return false;
      }
      if (!s) return true;
      return [q.legal_name, q.applicant_name, q.email, q.personal_email, q.phone, q.personal_phone, q.city, q.job_title].join(" ").toLowerCase().includes(s);
    });
  }, [search, statusFilter, agentRequests]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight md:text-3xl", children: t("agentRequests.title") }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: t("agentRequests.subtitle") })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "border-border/60 shadow-soft", children: [
      /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsx(SearchInput, { value: search, onChange: (v) => {
          setSearch(v);
          setPage(1);
        }, placeholder: "Search..." }),
        /* @__PURE__ */ jsxs(Select, { value: statusFilter, onValueChange: (v) => {
          setStatusFilter(v);
          setPage(1);
        }, children: [
          /* @__PURE__ */ jsx(SelectTrigger, { className: "w-full sm:w-[200px]", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Status" }),
            /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
            /* @__PURE__ */ jsx(SelectItem, { value: "approved", children: "Approved" }),
            /* @__PURE__ */ jsx(SelectItem, { value: "rejected", children: "Rejected" }),
            /* @__PURE__ */ jsx(SelectItem, { value: "archived", children: "Archived" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { className: "bg-muted/40", children: [
            /* @__PURE__ */ jsx(TableHead, { children: "Company Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Company Email" }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden md:table-cell", children: "Applicant" }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden lg:table-cell", children: "City" }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden lg:table-cell", children: "Job Title" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-end", children: "Details" })
          ] }) }),
          /* @__PURE__ */ jsxs(TableBody, { children: [
            loading && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 7, className: "py-12 text-center", children: "Loading..." }) }),
            !loading && current.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 7, className: "py-12 text-center text-muted-foreground", children: "No Results" }) }),
            !loading && current.map((q) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: q.legal_name }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-muted-foreground", children: q.email }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden md:table-cell", children: q.applicant_name }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden lg:table-cell", children: q.city }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden lg:table-cell", children: q.job_title }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs(Select, { value: normalizeStatus(q.status), onValueChange: (value) => updateStatus(q.id, value), children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[140px]", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "approved", children: "Approved" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "rejected", children: "Rejected" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "archived", children: "Archived" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-end", children: /* @__PURE__ */ jsxs(Button, { size: "sm", variant: "ghost", onClick: () => setActive(q), className: "gap-2", children: [
                /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "View" })
              ] }) })
            ] }, q.id))
          ] })
        ] }) }),
        /* @__PURE__ */ jsx(Pagination, { page, pageCount, onPageChange: setPage })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: !!active, onOpenChange: (o) => !o && setActive(null), children: /* @__PURE__ */ jsxs(DialogContent, { className: "max-h-[90vh] overflow-y-auto sm:max-w-5xl", children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxs(DialogTitle, { className: "text-2xl", children: [
          "Agent Request #",
          active?.id
        ] }),
        /* @__PURE__ */ jsxs(DialogDescription, { children: [
          "Full request details for ",
          active?.legal_name
        ] })
      ] }),
      active && /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-4 text-lg font-bold", children: "Basic Information" }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2", children: [
            /* @__PURE__ */ jsx(Field, { label: "Company Name", value: active.legal_name }),
            /* @__PURE__ */ jsx(Field, { label: "Applicant Name", value: active.applicant_name }),
            /* @__PURE__ */ jsx(Field, { label: "Company Email", value: active.email }),
            /* @__PURE__ */ jsx(Field, { label: "Personal Email", value: active.personal_email }),
            /* @__PURE__ */ jsx(Field, { label: "Company Phone", value: active.phone }),
            /* @__PURE__ */ jsx(Field, { label: "Personal Phone", value: active.personal_phone }),
            /* @__PURE__ */ jsx(Field, { label: "City", value: active.city }),
            /* @__PURE__ */ jsx(Field, { label: "Company Address", value: active.company_address }),
            /* @__PURE__ */ jsx(Field, { label: "Job Title", value: active.job_title }),
            /* @__PURE__ */ jsx(Field, { label: "Website", value: active.website || "-" }),
            /* @__PURE__ */ jsx(Field, { label: "Covered Countries", value: active.covered_countries || "-" }),
            /* @__PURE__ */ jsx(Field, { label: "Experience Years", value: active.experience_years ? `${active.experience_years} Years` : "-" }),
            /* @__PURE__ */ jsx(Field, { label: "Shipping Experience", value: active.has_shipping_experience ? "Yes" : "No" }),
            /* @__PURE__ */ jsx(Field, { label: "Agreement", value: active.agreement ? "Accepted" : "No" }),
            /* @__PURE__ */ jsx(Field, { label: "Created At", value: new Date(active.created_at).toLocaleString() }),
            /* @__PURE__ */ jsx(Field, { label: "Updated At", value: new Date(active.updated_at).toLocaleString() })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-4 text-lg font-bold", children: "Shipping Types" }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: active.shipping_types?.length ? active.shipping_types.map((type, index) => /* @__PURE__ */ jsx("div", { className: "rounded-full bg-primary/10 px-4 py-2 text-sm font-medium", children: type }, index)) : /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "No shipping types" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-4 text-lg font-bold", children: "Documents" }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 gap-6 md:grid-cols-2", children: [
            /* @__PURE__ */ jsx(DocumentCard, { title: "Commercial Register", file: active.commercial_register }),
            /* @__PURE__ */ jsx(DocumentCard, { title: "License", file: active.license }),
            /* @__PURE__ */ jsx(DocumentCard, { title: "Other Documents", file: active.other_documents })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
function Field({
  label,
  value
}) {
  return /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border bg-background p-4", children: [
    /* @__PURE__ */ jsx("p", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: label }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 break-words text-sm font-semibold", children: value || "-" })
  ] });
}
function DocumentCard({
  title,
  file
}) {
  if (!file) {
    return /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border p-4", children: [
      /* @__PURE__ */ jsx("p", { className: "font-semibold", children: title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "No file uploaded" })
    ] });
  }
  const fileUrl = `https://ba7ary.draconiccode.com/public/storage/${file}`;
  const isImage = file.endsWith(".png") || file.endsWith(".jpg") || file.endsWith(".jpeg") || file.endsWith(".webp");
  return /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border p-4 space-y-3", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("p", { className: "font-semibold", children: title }),
      /* @__PURE__ */ jsx("a", { href: fileUrl, target: "_blank", rel: "noreferrer", className: "text-sm font-medium text-primary underline", children: "Open" })
    ] }),
    isImage ? /* @__PURE__ */ jsx("img", { src: fileUrl, alt: title, className: "h-64 w-full rounded-xl object-cover border" }) : /* @__PURE__ */ jsx("div", { className: "flex h-64 items-center justify-center rounded-xl border bg-muted text-sm", children: "File Preview Not Supported" })
  ] });
}
export {
  AgentsPage as component
};
//# sourceMappingURL=_dashboard.agent-requests-CS5OcAgP.js.map
