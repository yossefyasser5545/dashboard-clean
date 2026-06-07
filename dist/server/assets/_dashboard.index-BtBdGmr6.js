import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate } from "@tanstack/react-router";
import { C as Card, a as CardContent } from "./card-CVDnmg2p.js";
import { B as Button } from "./button-DjOZMqFS.js";
import { FileText, UserCheck, MessageSquare, Phone } from "lucide-react";
import { u as useI18n } from "./router-DyLYbeIZ.js";
import "react";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
function OverviewPage() {
  const {
    t
  } = useI18n();
  const navigate = useNavigate();
  const dashboardItems = [{
    title: t("nav.quotes"),
    description: "Manage all quote requests",
    icon: FileText,
    color: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/40",
    to: "/quotes"
  }, {
    title: t("nav.agentRequests"),
    description: "Review and manage agent requests",
    icon: UserCheck,
    color: "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/40",
    to: "/agent-requests"
  }, {
    title: t("nav.contactRequests"),
    description: "View contact messages and requests",
    icon: MessageSquare,
    color: "text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-950/40",
    to: "/contact-requests"
  }, {
    title: t("nav.contactInfo"),
    description: "Update company contact information",
    icon: Phone,
    color: "text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-950/40",
    to: "/contact-info"
  }];
  return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-6 transition-colors duration-300", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl space-y-10", children: [
    /* @__PURE__ */ jsx("div", { className: "rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-8 md:p-10 transition-colors duration-300", children: /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsx("span", { className: "inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-950/40 px-4 py-1 text-sm font-medium text-blue-700 dark:text-blue-300", children: "Megt Admin Panel" }),
      /* @__PURE__ */ jsx("h1", { className: "text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white", children: "Welcome Back 👋" }),
      /* @__PURE__ */ jsx("p", { className: "max-w-2xl text-slate-500 dark:text-slate-400 text-base md:text-lg", children: "Manage your dashboard, requests, users, and platform settings from one powerful admin panel." })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6", children: dashboardItems.map((item, index) => {
      const Icon = item.icon;
      return /* @__PURE__ */ jsx(Card, { className: "group border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden bg-white dark:bg-slate-900", children: /* @__PURE__ */ jsxs(CardContent, { className: "p-7 flex flex-col gap-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsx("div", { className: `w-14 h-14 rounded-2xl flex items-center justify-center ${item.color}`, children: /* @__PURE__ */ jsx(Icon, { className: "w-7 h-7" }) }),
          /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-400 dark:text-slate-500 font-medium", children: [
            "0",
            index + 1
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-xl font-semibold text-slate-900 dark:text-white", children: item.title }),
          /* @__PURE__ */ jsx("p", { className: "text-sm leading-6 text-slate-500 dark:text-slate-400", children: item.description })
        ] }),
        /* @__PURE__ */ jsx(Button, { className: "mt-auto w-full rounded-xl h-11", onClick: () => navigate({
          to: item.to
        }), children: "Open Section" })
      ] }) }, index);
    }) }),
    /* @__PURE__ */ jsxs("div", { className: "text-center text-sm text-slate-400 dark:text-slate-500 pt-2", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Megt Dashboard. All rights reserved."
    ] })
  ] }) });
}
export {
  OverviewPage as component
};
//# sourceMappingURL=_dashboard.index-BtBdGmr6.js.map
