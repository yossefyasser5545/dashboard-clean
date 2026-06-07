import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Clock, MapPin, Mail, Phone, Pencil } from "lucide-react";
import { C as Card, a as CardContent } from "./card-CVDnmg2p.js";
import { B as Button } from "./button-DjOZMqFS.js";
import { I as Input } from "./input-D_U8fI25.js";
import { L as Label } from "./label-C8WJLhmR.js";
import { T as Textarea } from "./textarea-F69quoCd.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogFooter } from "./dialog-DNrxlBog.js";
import { u as useI18n } from "./router-DyLYbeIZ.js";
import { toast } from "sonner";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-label";
import "@radix-ui/react-dialog";
import "@tanstack/react-query";
import "@tanstack/react-router";
const ICONS = {
  phone: Phone,
  email: Mail,
  location: MapPin,
  hours: Clock
};
function ContactInfoPage() {
  const {
    t
  } = useI18n();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [draftValue, setDraftValue] = useState("");
  const [draftDesc, setDraftDesc] = useState("");
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://ba7ary.draconiccode.com/public/api/web-data", {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
        const data = await res.json();
        const formatted = [{
          id: 1,
          key: "phone",
          value: data?.phone?.value || "",
          description: data?.phone?.description || ""
        }, {
          id: 2,
          key: "email",
          value: data?.email?.value || "",
          description: data?.email?.description || ""
        }, {
          id: 3,
          key: "location",
          value: data?.location?.value || "",
          description: data?.location?.description || ""
        }, {
          id: 4,
          key: "hours",
          value: data?.hours?.value || "",
          description: data?.hours?.description || ""
        }];
        setItems(formatted);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  function openEdit(item) {
    setEditing(item);
    setDraftValue(item.value);
    setDraftDesc(item.description);
  }
  async function save() {
    if (!editing) return;
    try {
      const payload = {
        [editing.key]: {
          value: draftValue,
          description: draftDesc
        }
      };
      const res = await fetch("https://ba7ary.draconiccode.com/public/api/web-data", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Update failed");
      setItems((prev) => prev.map((x) => x.id === editing.id ? {
        ...x,
        value: draftValue,
        description: draftDesc
      } : x));
      toast.success(t("contactInfo.saved"));
      setEditing(null);
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  }
  if (loading) {
    return /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Loading contact info..." });
  }
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight md:text-3xl", children: t("contactInfo.title") }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: t("contactInfo.subtitle") })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2", children: items.map((item) => {
      const Icon = ICONS[item.key];
      return /* @__PURE__ */ jsx(Card, { className: "group border-border/60 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant", children: /* @__PURE__ */ jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-elegant", children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: t(`contactInfo.cards.${item.key}`) }),
            /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", onClick: () => openEdit(item), children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" }) })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-lg font-semibold", children: item.value }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: item.description })
        ] })
      ] }) }) }, item.id);
    }) }),
    /* @__PURE__ */ jsx(Dialog, { open: !!editing, onOpenChange: (o) => !o && setEditing(null), children: /* @__PURE__ */ jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { children: [
        t("contactInfo.edit"),
        " ",
        editing && t(`contactInfo.cards.${editing.key}`)
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: t("contactInfo.labelValue") }),
          /* @__PURE__ */ jsx(Input, { value: draftValue, onChange: (e) => setDraftValue(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: t("contactInfo.labelDesc") }),
          /* @__PURE__ */ jsx(Textarea, { rows: 3, value: draftDesc, onChange: (e) => setDraftDesc(e.target.value) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => setEditing(null), children: t("contactInfo.cancel") }),
        /* @__PURE__ */ jsx(Button, { onClick: save, children: t("contactInfo.save") })
      ] })
    ] }) })
  ] });
}
export {
  ContactInfoPage as component
};
//# sourceMappingURL=_dashboard.contact-info-AE8UTmWC.js.map
