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
function QuotesPage() {
  const {
    t
  } = useI18n();
  const [search, setSearch] = useState("");
  const [service, setService] = useState("all");
  const [page, setPage] = useState(1);
  const [quoteRequests, setQuoteRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(null);
  useEffect(() => {
    fetchQuotes();
  }, []);
  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch("https://ba7ary.draconiccode.com/public/api/admin/quote-requests", {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: token ? `Bearer ${token}` : ""
        }
      });
      if (!response.ok) {
        throw new Error("Failed to fetch quote requests");
      }
      const data = await response.json();
      setQuoteRequests(data.data || []);
    } catch (error) {
      console.error("Error fetching quote requests:", error);
    } finally {
      setLoading(false);
    }
  };
  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`https://ba7ary.draconiccode.com/public/api/admin/quote-requests/${id}/status`, {
        method: "PUT",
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
      setQuoteRequests((prev) => prev.map((q) => q.id === id ? {
        ...q,
        status
      } : q));
    } catch (err) {
      console.error(err);
    }
  };
  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();
    return quoteRequests.filter((q) => {
      if (service !== "all" && q.service_type !== service) return false;
      if (!s) return true;
      return [q.full_name, q.email, q.phone, q.pickup_country, q.import_country, q.pickup_city, q.service_type].join(" ").toLowerCase().includes(s);
    });
  }, [search, service, quoteRequests]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight md:text-3xl", children: t("quotes.title") }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: t("quotes.subtitle") })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "border-border/60 shadow-soft", children: [
      /* @__PURE__ */ jsx(CardHeader, { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: /* @__PURE__ */ jsx(SearchInput, { value: search, onChange: (v) => {
        setSearch(v);
        setPage(1);
      }, placeholder: t("quotes.search") }) }),
      /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { className: "bg-muted/40", children: [
            /* @__PURE__ */ jsx(TableHead, { children: t("quotes.cols.name") }),
            /* @__PURE__ */ jsx(TableHead, { children: t("quotes.cols.email") }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden md:table-cell", children: t("quotes.cols.phone") }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden lg:table-cell", children: t("quotes.cols.pickupCountry") }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden lg:table-cell", children: t("quotes.cols.importCountry") }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden xl:table-cell", children: t("quotes.cols.pickupCity") }),
            /* @__PURE__ */ jsx(TableHead, { children: t("quotes.cols.service") }),
            /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-end", children: t("quotes.cols.details") })
          ] }) }),
          /* @__PURE__ */ jsxs(TableBody, { children: [
            loading && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 9, className: "py-12 text-center", children: "Loading..." }) }),
            !loading && current.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 9, className: "py-12 text-center text-muted-foreground", children: t("common.noResults") }) }),
            !loading && current.map((q) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: q.full_name }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-muted-foreground", children: q.email }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden md:table-cell", children: q.phone }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden lg:table-cell", children: q.pickup_country }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden lg:table-cell", children: q.import_country }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden xl:table-cell", children: q.pickup_city }),
              /* @__PURE__ */ jsx(TableCell, { children: q.service_type }),
              /* @__PURE__ */ jsxs(Select, { value: q.status, onValueChange: (value) => updateStatus(q.id, value), children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[140px]", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "جديد", children: "جديد" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "قيد الانتظار", children: "قيد الانتظار" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "تمت المراجعة", children: "تمت المراجعة" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "مغلق", children: "مغلق" })
                ] })
              ] }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-end", children: /* @__PURE__ */ jsxs(Button, { size: "sm", variant: "ghost", onClick: () => setActive(q), children: [
                /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: t("quotes.details") })
              ] }) })
            ] }, q.id))
          ] })
        ] }) }),
        /* @__PURE__ */ jsx(Pagination, { page, pageCount, onPageChange: setPage })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: !!active, onOpenChange: (o) => !o && setActive(null), children: /* @__PURE__ */ jsxs(DialogContent, { className: "max-w-lg", children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxs(DialogTitle, { children: [
          t("quotes.detailsTitle"),
          " · ",
          active?.id
        ] }),
        /* @__PURE__ */ jsx(DialogDescription, { children: active?.full_name })
      ] }),
      active && /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4 text-sm", children: [
        /* @__PURE__ */ jsx(Field, { label: t("quotes.cols.email"), value: active.email }),
        /* @__PURE__ */ jsx(Field, { label: t("quotes.cols.phone"), value: active.phone }),
        /* @__PURE__ */ jsx(Field, { label: t("quotes.cols.pickupCountry"), value: active.pickup_country }),
        /* @__PURE__ */ jsx(Field, { label: t("quotes.cols.importCountry"), value: active.import_country }),
        /* @__PURE__ */ jsx(Field, { label: t("quotes.cols.pickupCity"), value: active.pickup_city }),
        /* @__PURE__ */ jsx(Field, { label: t("quotes.cols.service"), value: active.service_type }),
        /* @__PURE__ */ jsxs("div", { className: "col-span-2", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-medium text-muted-foreground", children: t("quotes.cols.details") }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 rounded-lg bg-muted p-3 text-sm", children: active.details })
        ] })
      ] })
    ] }) })
  ] });
}
function Field({
  label,
  value
}) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("p", { className: "text-xs font-medium text-muted-foreground", children: label }),
    /* @__PURE__ */ jsx("p", { className: "mt-0.5 font-medium", children: value })
  ] });
}
export {
  QuotesPage as component
};
//# sourceMappingURL=_dashboard.quotes-BZlxyww3.js.map
