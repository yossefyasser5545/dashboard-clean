import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import * as React from "react";
import { useState } from "react";
import { Check, Globe, Sun, Moon, Truck, Mail, Lock } from "lucide-react";
import { c as cn, B as Button } from "./button-DjOZMqFS.js";
import { I as Input } from "./input-D_U8fI25.js";
import { L as Label } from "./label-C8WJLhmR.js";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { u as useI18n, a as useTheme } from "./router-DyLYbeIZ.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-label";
import "@tanstack/react-query";
import "sonner";
const Checkbox = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  CheckboxPrimitive.Root,
  {
    ref,
    className: cn(
      "grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsx(CheckboxPrimitive.Indicator, { className: cn("grid place-content-center text-current"), children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" }) })
  }
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;
function LoginPage() {
  const {
    t,
    lang,
    setLang
  } = useI18n();
  const {
    theme,
    toggle
  } = useTheme();
  const navigate = useNavigate();
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("https://ba7ary.draconiccode.com/public/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }
      localStorage.setItem("token", data.token);
      if (data.admin) {
        localStorage.setItem("admin", JSON.stringify(data.admin));
      }
      navigate({
        to: "/"
      });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen w-full bg-background text-foreground", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative hidden w-1/2 overflow-hidden bg-brand-gradient lg:flex", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_70%,white,transparent_45%)]" }),
      /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex w-full flex-col justify-between p-12 text-white", children: [
        /* @__PURE__ */ jsx("svg", { width: "100", height: "60", viewBox: "0 0 78 44", fill: "none", xmlns: "http://www.w3.org/2000/svg" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-4xl font-bold leading-tight", children: t("login.heroTitle") }),
          /* @__PURE__ */ jsx("p", { className: "max-w-md text-base opacity-90", children: t("login.heroSub") })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-xs opacity-70", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Megt Logistics. All rights reserved."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex w-full flex-1 flex-col px-6 py-8 lg:w-1/2 lg:px-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "ms-auto flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", className: "gap-1.5", onClick: () => setLang(lang === "en" ? "ar" : "en"), children: [
          /* @__PURE__ */ jsx(Globe, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold", children: lang === "en" ? "AR" : "EN" })
        ] }),
        /* @__PURE__ */ jsx(Button, { size: "icon", variant: "ghost", onClick: toggle, children: theme === "dark" ? /* @__PURE__ */ jsx(Sun, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Moon, { className: "h-4 w-4" }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto flex w-full max-w-md flex-1 flex-col justify-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-8 flex items-center gap-3 lg:hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white", children: /* @__PURE__ */ jsx(Truck, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("p", { className: "text-lg font-bold tracking-tight", children: "Megt Logistics" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold tracking-tight", children: t("login.title") }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: t("login.subtitle") })
        ] }),
        /* @__PURE__ */ jsxs("form", { className: "mt-8 space-y-5", onSubmit: handleLogin, children: [
          error && /* @__PURE__ */ jsx("div", { className: "rounded-lg border border-red-500 bg-red-500/10 p-3 text-sm text-red-500", children: error }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "email", children: t("login.email") }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(Mail, { className: "pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
              /* @__PURE__ */ jsx(Input, { id: "email", type: "email", required: true, placeholder: t("login.emailPh"), className: "ps-9 h-11", value: email, onChange: (e) => setEmail(e.target.value) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "password", children: t("login.password") }),
              /* @__PURE__ */ jsx("button", { type: "button", className: "text-xs font-medium text-primary hover:underline", children: t("login.forgot") })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(Lock, { className: "pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
              /* @__PURE__ */ jsx(Input, { id: "password", type: "password", required: true, placeholder: t("login.passwordPh"), className: "ps-9 h-11", value: password, onChange: (e) => setPassword(e.target.value) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ jsx(Checkbox, { checked: remember, onCheckedChange: (c) => setRemember(!!c) }),
            /* @__PURE__ */ jsx("span", { children: t("login.remember") })
          ] }),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: loading, className: "h-11 w-full bg-brand-gradient text-base font-semibold shadow-elegant transition-transform hover:-translate-y-0.5", children: loading ? "Loading..." : t("login.submit") })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-8 text-center text-xs text-muted-foreground", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:underline", children: "Continue as guest →" }) })
      ] })
    ] })
  ] });
}
export {
  LoginPage as component
};
//# sourceMappingURL=login-BvVtoMok.js.map
