import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useRouterState, Link, useNavigate, Outlet } from "@tanstack/react-router";
import * as React from "react";
import { useState, useEffect } from "react";
import { LayoutDashboard, FileText, UserCheck, MessageSquare, NotebookText, Phone, X, ChevronRight, Check, Circle, Menu, Globe, Sun, Moon, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { u as useI18n, a as useTheme } from "./router-DyLYbeIZ.js";
import { c as cn, B as Button } from "./button-DjOZMqFS.js";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import "@tanstack/react-query";
import "sonner";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
function Logo({ collapsed = false, className }) {
  const { t } = useI18n();
  return /* @__PURE__ */ jsx("div", { className: cn("flex items-center gap-2.5", className), children: /* @__PURE__ */ jsxs(
    "svg",
    {
      width: "100",
      height: "60",
      viewBox: "0 0 78 44",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      children: [
        /* @__PURE__ */ jsx(
          "path",
          {
            d: "M77.8597 8.65829e-06H73.7968C72.0831 -0.000672461 70.3735 0.0388324 68.6673 0.118523C64.6017 0.307193 60.5525 0.714503 56.5373 1.36906C54.53 1.696 52.5323 2.08696 50.5482 2.54807C48.5654 3.00987 46.5956 3.53638 44.6497 4.14734C40.7585 5.36518 36.9517 6.89634 33.3397 8.81709C32.4372 9.29728 31.547 9.80131 30.6711 10.3285C29.7965 10.8584 28.9376 11.4128 28.0951 11.9911C26.4086 13.1463 24.7998 14.4125 23.2768 15.7693C22.5174 16.4497 21.7832 17.1574 21.0727 17.8848C20.897 18.0687 20.7172 18.2479 20.5449 18.4352L20.0266 18.9944L19.5205 19.5638C19.4353 19.6585 19.3522 19.7545 19.2705 19.8512L19.0239 20.1414L18.7781 20.4322L18.5383 20.7271C18.3796 20.9253 18.2168 21.1181 18.0629 21.3204L17.5984 21.9211L17.1468 22.5314C16.5528 23.3494 15.9875 24.1865 15.4528 25.0393C14.9216 25.8962 14.4209 26.768 13.9496 27.6528C13.4824 28.5409 13.0478 29.4427 12.6398 30.3534C12.6357 30.3629 12.6316 30.3718 12.6276 30.3813C12.2311 31.2872 11.862 32.2013 11.5235 33.1256C11.4383 33.3585 11.3579 33.5948 11.2755 33.8285L11.1529 34.1799L11.0378 34.5341L10.809 35.2411L10.5965 35.9522C10.5713 36.0339 10.5467 36.1157 10.5236 36.1974C10.5236 36.1974 10.5236 36.1974 10.5236 36.1981C10.4786 36.3534 10.4364 36.51 10.3928 36.666C10.3281 36.9051 10.2593 37.1421 10.1987 37.3812C10.0788 37.8607 9.9528 38.3375 9.84791 38.819C9.62178 39.7787 9.43924 40.7459 9.26759 41.7131C9.17019 42.2873 9.08233 42.8628 9.00264 43.4391C8.96313 43.7238 9.3793 43.8055 9.44945 43.5262C9.59112 42.967 9.74097 42.4106 9.89899 41.8575C10.1728 40.9257 10.4568 39.9994 10.7817 39.0887C10.9357 38.631 11.11 38.1795 11.2783 37.7272C11.3627 37.5011 11.4553 37.2783 11.5432 37.0542C11.6324 36.8302 11.7203 36.6068 11.8163 36.3854C13.2991 32.8306 15.2274 29.4938 17.5732 26.5262C18.0629 25.9057 18.5703 25.3015 19.0941 24.7151C20.4318 23.2173 21.8799 21.8292 23.4158 20.5589C23.4158 20.5589 26.1205 17.5334 33.3744 14.4247C34.0848 14.1053 34.8007 13.7988 35.5247 13.5114C38.8636 12.1845 42.338 11.2058 45.8689 10.4974C52.5221 9.01053 60.9312 7.92483 71.4286 7.78111L77.8583 7.78043V8.65829e-06H77.8597Z",
            fill: "#FF0000"
          }
        ),
        /* @__PURE__ */ jsx(
          "path",
          {
            d: "M2.28 36V17.616H2.304L12.12 31.536L10.632 31.2L20.424 17.616H20.472V36H16.992V25.464L17.208 27.264L11.232 35.76H11.184L5.04 27.264L5.64 25.608V36H2.28ZM25.0378 18.336H37.0858V21.696H28.5178V25.464H36.1018V28.824H28.5178V32.64H37.4218V36H25.0378V18.336ZM55.3502 34.224C55.1422 34.448 54.8142 34.68 54.3662 34.92C53.9182 35.144 53.3982 35.352 52.8062 35.544C52.2302 35.736 51.6382 35.888 51.0302 36C50.4222 36.128 49.8462 36.192 49.3022 36.192C47.8622 36.192 46.5662 35.984 45.4142 35.568C44.2622 35.136 43.2782 34.544 42.4622 33.792C41.6462 33.024 41.0222 32.12 40.5902 31.08C40.1582 30.04 39.9422 28.904 39.9422 27.672C39.9422 26.056 40.1822 24.656 40.6622 23.472C41.1582 22.272 41.8222 21.28 42.6542 20.496C43.5022 19.696 44.4702 19.104 45.5582 18.72C46.6622 18.336 47.8142 18.144 49.0142 18.144C50.1502 18.144 51.1902 18.272 52.1342 18.528C53.0782 18.768 53.8782 19.072 54.5342 19.44L53.4062 22.68C53.1182 22.52 52.7342 22.36 52.2542 22.2C51.7742 22.04 51.2862 21.912 50.7902 21.816C50.2942 21.704 49.8542 21.648 49.4702 21.648C48.5102 21.648 47.6622 21.768 46.9262 22.008C46.1902 22.248 45.5662 22.608 45.0542 23.088C44.5582 23.568 44.1822 24.168 43.9262 24.888C43.6702 25.592 43.5422 26.416 43.5422 27.36C43.5422 28.192 43.6862 28.944 43.9742 29.616C44.2622 30.272 44.6622 30.832 45.1742 31.296C45.7022 31.76 46.3182 32.112 47.0222 32.352C47.7422 32.592 48.5342 32.712 49.3982 32.712C49.8942 32.712 50.3502 32.68 50.7662 32.616C51.1822 32.536 51.5342 32.416 51.8222 32.256V30.12H48.7742V26.76H55.3502V34.224ZM58.1034 18.336H70.0074V21.696H65.7114V36H62.2314V21.696H58.1034V18.336Z",
            fill: "#0051FF"
          }
        )
      ]
    }
  ) });
}
const items = [
  { to: "/", labelKey: "nav.overview", icon: LayoutDashboard, exact: true },
  { to: "/quotes", labelKey: "nav.quotes", icon: FileText },
  { to: "/agent-requests", labelKey: "nav.agentRequests", icon: UserCheck },
  { to: "/contact-requests", labelKey: "nav.contactRequests", icon: MessageSquare },
  { to: "/blogs", labelKey: "nav.blogs", icon: NotebookText },
  { to: "/contact-info", labelKey: "nav.contactInfo", icon: Phone }
];
function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile
}) {
  const { t } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = /* @__PURE__ */ jsx("nav", { className: "flex flex-col gap-1 p-3", children: items.map(({ to, labelKey, icon: Icon, exact }) => {
    const active = exact ? pathname === to : pathname.startsWith(to);
    return /* @__PURE__ */ jsxs(
      Link,
      {
        to,
        onClick: onCloseMobile,
        className: cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
          active ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-soft" : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
          collapsed && "justify-center px-2"
        ),
        children: [
          active && /* @__PURE__ */ jsx("span", { className: "absolute inset-y-2 start-0 w-1 rounded-full bg-primary", "aria-hidden": true }),
          /* @__PURE__ */ jsx(Icon, { className: cn("h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-110", active && "text-primary") }),
          !collapsed && /* @__PURE__ */ jsx("span", { className: "truncate", children: t(labelKey) })
        ]
      },
      to
    );
  }) });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "aside",
      {
        className: cn(
          "hidden lg:flex shrink-0 flex-col border-e border-sidebar-border bg-sidebar transition-[width] duration-300",
          collapsed ? "w-[76px]" : "w-64"
        ),
        children: [
          /* @__PURE__ */ jsx("div", { className: cn("flex h-16 items-center border-b border-sidebar-border px-4", collapsed && "justify-center px-2"), style: { justifyContent: "center", paddingBlock: "2.5em" }, children: /* @__PURE__ */ jsx(Logo, { collapsed }) }),
          nav,
          /* @__PURE__ */ jsx("div", { className: "mt-auto p-3", children: !collapsed && /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-gradient p-4 text-white shadow-elegant", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider opacity-80", children: "Megt" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm font-medium", children: "Logistics simplified." })
          ] }) })
        ]
      }
    ),
    mobileOpen && /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 z-50 lg:hidden", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-fade-in",
          onClick: onCloseMobile
        }
      ),
      /* @__PURE__ */ jsxs("aside", { className: "absolute inset-y-0 start-0 flex w-72 flex-col border-e border-sidebar-border bg-sidebar shadow-elegant animate-fade-in", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex h-16 items-center justify-between border-b border-sidebar-border px-4", children: [
          /* @__PURE__ */ jsx(Logo, {}),
          /* @__PURE__ */ jsx(Button, { size: "icon", variant: "ghost", onClick: onCloseMobile, children: /* @__PURE__ */ jsx(X, { className: "h-5 w-5" }) })
        ] }),
        nav
      ] })
    ] })
  ] });
}
const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuSubTrigger = React.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ jsxs(
  DropdownMenuPrimitive.SubTrigger,
  {
    ref,
    className: cn(
      "flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx(ChevronRight, { className: "ml-auto" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
const DropdownMenuSubContent = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.SubContent,
  {
    ref,
    className: cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
const DropdownMenuContent = React.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
const DropdownMenuItem = React.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Item,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
const DropdownMenuCheckboxItem = React.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ jsxs(
  DropdownMenuPrimitive.CheckboxItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    checked,
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
const DropdownMenuRadioItem = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(
  DropdownMenuPrimitive.RadioItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Circle, { className: "h-2 w-2 fill-current" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
const DropdownMenuLabel = React.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
    ...props
  }
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
const DropdownMenuSeparator = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenuPrimitive.Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
function Topbar({
  onToggleSidebar,
  onOpenMobileSidebar
}) {
  const { theme, toggle } = useTheme();
  const { lang, setLang, t } = useI18n();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6", children: [
    /* @__PURE__ */ jsx(
      Button,
      {
        size: "icon",
        variant: "ghost",
        className: "lg:hidden",
        onClick: onOpenMobileSidebar,
        "aria-label": "Open menu",
        children: /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5" })
      }
    ),
    /* @__PURE__ */ jsx(
      Button,
      {
        size: "icon",
        variant: "ghost",
        className: "hidden lg:inline-flex",
        onClick: onToggleSidebar,
        "aria-label": "Toggle sidebar",
        children: /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5" })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "ms-auto flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "gap-1.5",
          onClick: () => setLang(lang === "en" ? "ar" : "en"),
          children: [
            /* @__PURE__ */ jsx(Globe, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold", children: lang === "en" ? "AR" : "EN" })
          ]
        }
      ),
      /* @__PURE__ */ jsx(Button, { size: "icon", variant: "ghost", onClick: toggle, "aria-label": "Toggle theme", children: theme === "dark" ? /* @__PURE__ */ jsx(Sun, { className: "h-[18px] w-[18px]" }) : /* @__PURE__ */ jsx(Moon, { className: "h-[18px] w-[18px]" }) }),
      /* @__PURE__ */ jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { variant: "ghost", className: "ms-1 gap-2 px-2", children: [
          /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white", children: "MA" }),
          /* @__PURE__ */ jsxs("div", { className: "hidden text-start md:block", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-medium leading-tight", children: "Megt Admin" }),
            /* @__PURE__ */ jsx("p", { className: "text-[11px] leading-tight text-muted-foreground", children: "admin@megt.com" })
          ] }),
          /* @__PURE__ */ jsx(ChevronDown, { className: "hidden h-4 w-4 text-muted-foreground md:block" })
        ] }) }),
        /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "end", className: "w-52", children: [
          /* @__PURE__ */ jsx(DropdownMenuLabel, { children: "Megt Admin" }),
          /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsxs(DropdownMenuItem, { children: [
            /* @__PURE__ */ jsx(User, { className: "me-2 h-4 w-4" }),
            t("nav.profile")
          ] }),
          /* @__PURE__ */ jsxs(DropdownMenuItem, { children: [
            /* @__PURE__ */ jsx(Settings, { className: "me-2 h-4 w-4" }),
            t("nav.settings")
          ] }),
          /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsxs(
            DropdownMenuItem,
            {
              onClick: () => {
                localStorage.removeItem("token");
                navigate({ to: "/login" });
              },
              children: [
                /* @__PURE__ */ jsx(LogOut, { className: "me-2 h-4 w-4" }),
                t("nav.logout")
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function DashboardLayout() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [checkedAuth, setCheckedAuth] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate({
        to: "/login",
        replace: true
      });
      return;
    }
    setCheckedAuth(true);
  }, [navigate]);
  if (!checkedAuth) {
    return null;
  }
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen w-full bg-background text-foreground", children: [
    /* @__PURE__ */ jsx(Sidebar, { collapsed, mobileOpen, onCloseMobile: () => setMobileOpen(false) }),
    /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ jsx(Topbar, { onToggleSidebar: () => setCollapsed((c) => !c), onOpenMobileSidebar: () => setMobileOpen(true) }),
      /* @__PURE__ */ jsx("main", { className: "flex-1 px-4 py-6 md:px-6 lg:px-8", children: /* @__PURE__ */ jsx("div", { className: "mx-auto w-full max-w-[1400px] animate-fade-in", children: /* @__PURE__ */ jsx(Outlet, {}) }) })
    ] })
  ] });
}
export {
  DashboardLayout as component
};
//# sourceMappingURL=_dashboard-CZX9ZYi4.js.map
