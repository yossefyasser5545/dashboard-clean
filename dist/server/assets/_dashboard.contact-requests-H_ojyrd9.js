import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect, useMemo } from "react";
import { Eye, Trash2 } from "lucide-react";
import { C as Card, b as CardHeader, a as CardContent } from "./card-CVDnmg2p.js";
import { S as SearchInput, T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, P as Pagination } from "./Pagination-DV3KxdKL.js";
import { B as Button } from "./button-DjOZMqFS.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogDescription, e as DialogFooter } from "./dialog-DNrxlBog.js";
import { u as useI18n } from "./router-DyLYbeIZ.js";
import { toast } from "sonner";
import "./input-D_U8fI25.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-dialog";
import "@tanstack/react-query";
import "@tanstack/react-router";
const PAGE_SIZE = 8;
function ContactsPage() {
  const {
    t
  } = useI18n();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [del, setDel] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://ba7ary.draconiccode.com/public/api/contact-requests", {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
        const data = await res.json();
        setItems(data.data ?? data);
      } catch (err) {
        toast.error("Failed to fetch contact requests");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();
    if (!s) return items;
    return items.filter((c) => [c.name, c.email, c.phone, c.message].join(" ").toLowerCase().includes(s));
  }, [items, search]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`https://ba7ary.draconiccode.com/public/api/contact-requests/${id}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (!res.ok) {
        throw new Error("Delete failed");
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast.success("Contact request deleted successfully");
    } catch (error) {
      toast.error("Failed to delete contact request");
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold md:text-3xl", children: t("contacts.title") }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: t("contacts.subtitle") })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(SearchInput, { value: search, onChange: (v) => {
        setSearch(v);
        setPage(1);
      }, placeholder: t("contacts.search") }) }),
      /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
        loading ? /* @__PURE__ */ jsx("p", { className: "text-center py-10 text-muted-foreground", children: "Loading..." }) : /* @__PURE__ */ jsx("div", { className: "overflow-x-auto border rounded-lg", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { children: "Name" }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden sm:table-cell", children: "Email" }),
            /* @__PURE__ */ jsx(TableHead, { className: "hidden md:table-cell", children: "Phone" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Message" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-end", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxs(TableBody, { children: [
            current.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 5, className: "text-center py-10", children: "No results" }) }),
            current.map((c) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { children: c.name }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden sm:table-cell", children: c.email }),
              /* @__PURE__ */ jsx(TableCell, { className: "hidden md:table-cell", children: c.phone }),
              /* @__PURE__ */ jsx(TableCell, { className: "truncate max-w-xs", children: c.message }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-end", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
                /* @__PURE__ */ jsx(Button, { size: "icon", variant: "ghost", onClick: () => setView(c), children: /* @__PURE__ */ jsx(Eye, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ jsx(Button, { size: "icon", variant: "ghost", className: "text-destructive hover:bg-destructive/10 hover:text-destructive", onClick: () => setDel(c), children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) })
              ] }) })
            ] }, c.id))
          ] })
        ] }) }),
        /* @__PURE__ */ jsx(Pagination, { page, pageCount, onPageChange: setPage })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: !!view, onOpenChange: (o) => !o && setView(null), children: /* @__PURE__ */ jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsx(DialogTitle, { children: view?.name }),
        /* @__PURE__ */ jsxs(DialogDescription, { children: [
          view?.email,
          " · ",
          view?.phone
        ] })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "p-4 bg-muted rounded-lg", children: view?.message })
    ] }) }),
    /* @__PURE__ */ jsx(Dialog, { open: !!del, onOpenChange: (o) => !o && setDel(null), children: /* @__PURE__ */ jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsx(DialogTitle, { children: "Confirm delete" }),
        /* @__PURE__ */ jsx(DialogDescription, { children: "Are you sure?" })
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => setDel(null), children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { variant: "destructive", onClick: () => {
          if (del) handleDelete(del.id);
          setDel(null);
        }, children: "Delete" })
      ] })
    ] }) })
  ] });
}
export {
  ContactsPage as component
};
//# sourceMappingURL=_dashboard.contact-requests-H_ojyrd9.js.map
