import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { Plus, Eye, Trash2 } from "lucide-react";
import { C as Card, b as CardHeader, a as CardContent } from "./card-CVDnmg2p.js";
import { S as SearchInput, T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell, P as Pagination } from "./Pagination-DV3KxdKL.js";
import { B as Button } from "./button-DjOZMqFS.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogDescription } from "./dialog-DNrxlBog.js";
import { u as useI18n } from "./router-DyLYbeIZ.js";
import "./input-D_U8fI25.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-dialog";
import "@tanstack/react-query";
import "sonner";
const PAGE_SIZE = 8;
function BlogsPage() {
  const {
    t
  } = useI18n();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(null);
  useEffect(() => {
    fetchBlogs();
  }, []);
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch("https://ba7ary.draconiccode.com/public/api/blogs", {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: token ? `Bearer ${token}` : ""
        }
      });
      if (!response.ok) throw new Error("Failed to fetch blogs");
      const result = await response.json();
      setBlogs(result.data || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };
  const deleteBlog = async (id) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`https://ba7ary.draconiccode.com/public/api/blogs/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: token ? `Bearer ${token}` : ""
        }
      });
      if (!response.ok) throw new Error("Failed to delete blog");
      setBlogs((prev) => prev.filter((blog) => blog.id !== id));
      if (active?.id === id) setActive(null);
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };
  const fetchSingleBlogDetails = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`https://ba7ary.draconiccode.com/public/api/blogs/${id}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : ""
        }
      });
      if (!response.ok) throw new Error("Failed to fetch blog details");
      const result = await response.json();
      setActive(result.data);
    } catch (error) {
      console.error(error);
    }
  };
  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();
    if (!s) return blogs;
    return blogs.filter((b) => {
      return Object.values(b.title).filter(Boolean).join(" ").toLowerCase().includes(s);
    });
  }, [search, blogs]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight md:text-3xl", children: t("blogs.title", "Blogs Management") }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: t("blogs.subtitle", "Manage your multi-language blogs and content paragraphs.") })
      ] }),
      /* @__PURE__ */ jsx(Link, { to: "/blogs-cr", children: /* @__PURE__ */ jsxs(Button, { className: "gap-2", children: [
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        t("blogs.addNew", "Add New Blog")
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "border-border/60 shadow-soft", children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(SearchInput, { value: search, onChange: (v) => {
        setSearch(v);
        setPage(1);
      }, placeholder: t("blogs.searchPlaceholder", "Search blogs by title...") }) }),
      /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { className: "bg-muted/40", children: [
            /* @__PURE__ */ jsx(TableHead, { className: "w-[100px]", children: t("blogs.table.banner", "Banner") }),
            /* @__PURE__ */ jsx(TableHead, { children: t("blogs.table.titleAr", "Title (Arabic)") }),
            /* @__PURE__ */ jsx(TableHead, { children: t("blogs.table.titleEn", "Title (English)") }),
            /* @__PURE__ */ jsx(TableHead, { children: t("blogs.table.createdAt", "Created At") }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-end", children: t("blogs.table.actions", "Actions") })
          ] }) }),
          /* @__PURE__ */ jsxs(TableBody, { children: [
            loading && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 5, className: "py-12 text-center", children: "Loading Blogs..." }) }),
            !loading && currentData.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 5, className: "py-12 text-center text-muted-foreground", children: "No Blogs Found" }) }),
            !loading && currentData.map((blog) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("img", { src: blog.banner_image, alt: "Banner", className: "h-10 w-16 rounded object-cover border" }) }),
              /* @__PURE__ */ jsx(TableCell, { className: "font-medium direction-rtl", children: blog.title.ar || "-" }),
              /* @__PURE__ */ jsx(TableCell, { children: blog.title.en || "-" }),
              /* @__PURE__ */ jsx(TableCell, { children: new Date(blog.created_at).toLocaleDateString() }),
              /* @__PURE__ */ jsxs(TableCell, { className: "text-end space-x-1", children: [
                /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", onClick: () => fetchSingleBlogDetails(blog.id), children: /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4 text-sky-600" }) }),
                /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", onClick: () => deleteBlog(blog.id), children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })
              ] })
            ] }, blog.id))
          ] })
        ] }) }),
        /* @__PURE__ */ jsx(Pagination, { page, pageCount, onPageChange: setPage })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: !!active, onOpenChange: (o) => !o && setActive(null), children: /* @__PURE__ */ jsxs(DialogContent, { className: "max-h-[85vh] overflow-y-auto sm:max-w-4xl", children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsx(DialogTitle, { className: "text-xl", children: "Blog Details" }),
        /* @__PURE__ */ jsxs(DialogDescription, { children: [
          "Viewing full information for Blog #",
          active?.id
        ] })
      ] }),
      active && /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase text-muted-foreground mb-2", children: "Main Banner" }),
          /* @__PURE__ */ jsx("img", { src: active.banner_image, alt: "Blog Banner", className: "w-full h-64 object-cover rounded-xl border" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-muted/30 p-4", children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-bold border-b pb-2 mb-3", children: "Blog Titles (5 Languages)" }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Arabic (EN):" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "block p-2 bg-background rounded border mt-1", children: active.title.en })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "English (EN):" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "block p-2 bg-background rounded border mt-1", children: active.title.ar })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "French (FR):" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "block p-2 bg-background rounded border mt-1", children: active.title.fr || "-" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Spanish (DE):" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "block p-2 bg-background rounded border mt-1", children: active.title.de || "-" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Turkish (TR):" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "block p-2 bg-background rounded border mt-1", children: active.title.tr || "-" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("p", { className: "text-md font-bold text-primary", children: [
            "Dynamic Paragraphs (",
            active.paragraphs?.length || 0,
            ")"
          ] }),
          active.paragraphs?.map((p, index) => /* @__PURE__ */ jsxs("div", { className: "p-4 border rounded-xl space-y-4 bg-background", children: [
            /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between border-b pb-2", children: /* @__PURE__ */ jsxs("span", { className: "font-semibold text-sm bg-primary/10 text-primary px-2 py-1 rounded", children: [
              "Paragraph #",
              index + 1
            ] }) }),
            p.image && /* @__PURE__ */ jsxs("div", { className: "w-48", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Paragraph Image" }),
              /* @__PURE__ */ jsx("img", { src: p.image, alt: "Paragraph", className: "h-24 w-full object-cover rounded border" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-xs", children: [
              /* @__PURE__ */ jsxs("div", { className: "space-y-2 border-r pr-2", children: [
                /* @__PURE__ */ jsx("p", { className: "font-bold text-muted-foreground", children: "Titles per Language:" }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "EN:" }),
                  " ",
                  p.title.en
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "AR:" }),
                  " ",
                  p.title.ar
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "FR:" }),
                  " ",
                  p.title.fr || "-"
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "DE:" }),
                  " ",
                  p.title.de || "-"
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "TR:" }),
                  " ",
                  p.title.tr || "-"
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx("p", { className: "font-bold text-muted-foreground", children: "Content per Language:" }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "EN:" }),
                  " ",
                  p.content.en
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "AR:" }),
                  " ",
                  p.content.ar
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "FR:" }),
                  " ",
                  p.content.fr || "-"
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "DE:" }),
                  " ",
                  p.content.de || "-"
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { children: "TR:" }),
                  " ",
                  p.content.tr || "-"
                ] })
              ] })
            ] })
          ] }, p.id))
        ] })
      ] })
    ] }) })
  ] });
}
export {
  BlogsPage as component
};
//# sourceMappingURL=_dashboard.blogs-DnhZktBK.js.map
