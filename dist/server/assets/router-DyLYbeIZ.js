import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext } from "react";
import { Toaster as Toaster$1 } from "sonner";
const appCss = "/assets/styles-CRaGi0fb.css";
const ThemeContext = createContext(null);
function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("light");
  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("megt-theme") || "light";
    setThemeState(stored);
  }, []);
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("megt-theme", theme);
  }, [theme]);
  return /* @__PURE__ */ jsx(
    ThemeContext.Provider,
    {
      value: { theme, setTheme: setThemeState, toggle: () => setThemeState((t) => t === "dark" ? "light" : "dark") },
      children
    }
  );
}
function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
const translations = {
  en: {
    brand: { name: "Megt", tagline: "Logistics Admin" },
    nav: {
      overview: "Overview",
      quotes: "Quote Requests",
      agentRequests: "Agent Requests",
      contactRequests: "Contact Requests",
      contactInfo: "Contact Info",
      blogs: "Blogs",
      logout: "Logout",
      profile: "Profile",
      settings: "Settings",
      notifications: "Notifications"
    },
    login: {
      title: "Welcome back",
      subtitle: "Sign in to your Megt admin dashboard",
      email: "Email address",
      emailPh: "admin@megtlogistics.com",
      password: "Password",
      passwordPh: "Enter your password",
      remember: "Remember me",
      forgot: "Forgot password?",
      submit: "Sign in",
      heroTitle: "Move the world, one shipment at a time.",
      heroSub: "The admin command center for Megt Logistics — manage quotes, requests, and clients in one place."
    },
    overview: {
      title: "Dashboard Overview",
      subtitle: "Welcome back, here is what's happening today.",
      totalContacts: "Total Contact Requests",
      totalQuotes: "Total Quote Requests",
      totalUsers: "Total Users",
      vsLastMonth: "vs last month",
      latestContacts: "Latest Contact Requests",
      latestQuotes: "Latest Quote Requests",
      viewAll: "View all",
      requestsTrend: "Requests Trend",
      requestsTrendSub: "Quotes & contacts in the last 12 months",
      serviceSplit: "Service Type Split",
      serviceSplitSub: "Distribution of quote requests",
      activity: "Recent Activity"
    },
    quotes: {
      title: "Quote Requests",
      subtitle: "Manage and track all incoming quote requests",
      search: "Search quotes...",
      filterAll: "All services",
      details: "Details",
      cols: {
        name: "Full Name",
        email: "Email",
        phone: "Phone",
        pickupCountry: "Pickup Country",
        importCountry: "Import Country",
        pickupCity: "Pickup City",
        service: "Service Type",
        details: "Details"
      },
      detailsTitle: "Quote Details"
    },
    agentRequests: {
      title: "Agent Requests",
      subtitle: "Manage all Agent requests",
      search: "Search agents...",
      filterAll: "All services",
      details: "Details",
      cols: {
        companyName: "Company Name",
        companyEmail: "Company Email",
        userName: "User Name",
        userEmail: "User Email",
        userPhone: "User Phone",
        jobTitle: "Job Title",
        status: "Status",
        applicantName: "Applicant's Name",
        details: "Details"
      },
      detailsTitle: "Agent Details"
    },
    contacts: {
      title: "Contact Requests",
      subtitle: "All messages received from your contact form",
      search: "Search contacts...",
      view: "View",
      delete: "Delete",
      confirmDelete: "Delete this contact request?",
      confirmDeleteSub: "This action cannot be undone.",
      cancel: "Cancel",
      cols: { name: "Name", email: "Email", phone: "Phone", message: "Message", actions: "Actions" },
      messageFrom: "Message from"
    },
    contactInfo: {
      title: "Contact Information",
      subtitle: "Edit your public contact details",
      edit: "Edit",
      save: "Save changes",
      cancel: "Cancel",
      labelTitle: "Title",
      labelValue: "Value",
      labelDesc: "Description",
      cards: {
        phone: "Phone",
        email: "Email",
        location: "Location",
        hours: "Working Hours"
      },
      saved: "Updated successfully"
    },
    common: {
      page: "Page",
      of: "of",
      next: "Next",
      prev: "Previous",
      noResults: "No results found",
      status: { new: "New", pending: "Pending", reviewed: "Reviewed", closed: "Closed" }
    },
    blogs: {
      title: "Blogs Management",
      subtitle: "Manage your multi-language blogs and content paragraphs.",
      addNew: "Add New Blog",
      searchPlaceholder: "Search blogs by title...",
      table: {
        banner: "Banner",
        titleAr: "Title (Arabic)",
        titleEn: "Title (English)",
        createdAt: "Created At",
        actions: "Actions"
      },
      loading: "Loading Blogs...",
      noBlogs: "No Blogs Found",
      details: {
        title: "Blog Details",
        description: "Viewing full information for Blog",
        mainBanner: "Main Banner",
        blogTitles: "Blog Titles (5 Languages)",
        languages: {
          ar: "Arabic",
          en: "English",
          fr: "French",
          es: "Spanish",
          tr: "Turkish"
        },
        dynamicParagraphs: "Dynamic Paragraphs",
        paragraph: "Paragraph",
        paragraphImage: "Paragraph Image",
        titlesPerLanguage: "Titles per Language",
        contentPerLanguage: "Content per Language"
      },
      delete: {
        confirm: "Are you sure you want to delete this blog?"
      },
      createBlog: {
        back: "Back",
        saveBlog: "Save Blog",
        saving: "Saving...",
        mainSetup: "1. Main Blog Setup",
        blogTitleLabel: "Blog Title",
        enterTitleIn: "Enter title in",
        mainBannerLabel: "Main Banner Image *",
        paragraphsSetup: "2. Blog Paragraphs Setup",
        addParagraph: "Add Next Paragraph",
        paragraphForm: "Paragraph Form",
        paragraphImageLabel: "Paragraph Image (Optional)",
        contentLayer: "Content Layer",
        subheadingPh: "Subheading",
        contentTextLabel: "Content Text",
        writeBodyPh: "Write paragraph body...",
        alertBannerRequired: "Please upload a main banner image",
        alertSuccess: "Blog created successfully!",
        alertError: "Something went wrong"
      }
    }
  },
  ar: {
    brand: { name: "Megt", tagline: "لوحة الإدارة" },
    nav: {
      overview: "نظرة عامة",
      quotes: "طلبات الأسعار",
      agentRequests: "طلبات الوكلاء",
      contactRequests: "طلبات التواصل",
      contactInfo: "معلومات الاتصال",
      blogs: "المدونات",
      logout: "تسجيل الخروج",
      profile: "الملف الشخصي",
      settings: "الإعدادات",
      notifications: "الإشعارات"
    },
    login: {
      title: "مرحباً بعودتك",
      subtitle: "سجّل الدخول إلى لوحة إدارة Megt",
      email: "البريد الإلكتروني",
      emailPh: "admin@megtlogistics.com",
      password: "كلمة المرور",
      passwordPh: "أدخل كلمة المرور",
      remember: "تذكرني",
      forgot: "نسيت كلمة المرور؟",
      submit: "تسجيل الدخول",
      heroTitle: "نُحرّك العالم، شحنة تلو الأخرى.",
      heroSub: "مركز التحكم الإداري لشركة Megt للخدمات اللوجستية — إدارة طلبات الأسعار والتواصل والعملاء في مكان واحد."
    },
    overview: {
      title: "نظرة عامة على اللوحة",
      subtitle: "مرحباً بعودتك، إليك ما يحدث اليوم.",
      totalContacts: "إجمالي طلبات التواصل",
      totalQuotes: "إجمالي طلبات الأسعار",
      totalUsers: "إجمالي المستخدمين",
      vsLastMonth: "مقارنة بالشهر الماضي",
      latestContacts: "أحدث طلبات التواصل",
      latestQuotes: "أحدث طلبات الأسعار",
      viewAll: "عرض الكل",
      requestsTrend: "اتجاه الطلبات",
      requestsTrendSub: "الأسعار والتواصل خلال آخر 12 شهراً",
      serviceSplit: "توزيع أنواع الخدمات",
      serviceSplitSub: "توزيع طلبات الأسعار حسب الخدمة",
      activity: "النشاط الأخير"
    },
    quotes: {
      title: "طلبات الأسعار",
      subtitle: "إدارة ومتابعة جميع طلبات الأسعار الواردة",
      search: "ابحث في الطلبات...",
      filterAll: "كل الخدمات",
      details: "التفاصيل",
      cols: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "الهاتف",
        pickupCountry: "بلد الاستلام",
        importCountry: "بلد الاستيراد",
        pickupCity: "مدينة الاستلام",
        service: "نوع الخدمة",
        details: "التفاصيل"
      },
      detailsTitle: "تفاصيل الطلب"
    },
    agentRequests: {
      title: "طلبات الوكلاء",
      subtitle: "إدارة جميع طلبات الوكلاء",
      search: "ابحث في الوكلاء...",
      filterAll: "كل الخدمات",
      details: "التفاصيل",
      cols: {
        companyName: "اسم الشركة",
        companyEmail: "البريد الإلكتروني للشركة",
        userName: "اسم المستخدم",
        userEmail: "البريد الإلكتروني للمستخدم",
        userPhone: "هاتف المستخدم",
        jobTitle: "المسمى الوظيفي",
        status: "الحالة",
        applicantName: "اسم مقدم الطلب",
        details: "تفاصيل"
      },
      detailsTitle: "تفاصيل الوكيل"
    },
    contacts: {
      title: "طلبات التواصل",
      subtitle: "جميع الرسائل الواردة من نموذج التواصل",
      search: "ابحث في الرسائل...",
      view: "عرض",
      delete: "حذف",
      confirmDelete: "حذف طلب التواصل هذا؟",
      confirmDeleteSub: "لا يمكن التراجع عن هذا الإجراء.",
      cancel: "إلغاء",
      cols: { name: "الاسم", email: "البريد", phone: "الهاتف", message: "الرسالة", actions: "إجراءات" },
      messageFrom: "رسالة من"
    },
    contactInfo: {
      title: "معلومات الاتصال",
      subtitle: "تعديل بيانات الاتصال العامة",
      edit: "تعديل",
      save: "حفظ التغييرات",
      cancel: "إلغاء",
      labelTitle: "العنوان",
      labelValue: "القيمة",
      labelDesc: "الوصف",
      cards: {
        phone: "الهاتف",
        email: "البريد الإلكتروني",
        location: "الموقع",
        hours: "ساعات العمل"
      },
      saved: "تم التحديث بنجاح"
    },
    common: {
      page: "صفحة",
      of: "من",
      next: "التالي",
      prev: "السابق",
      noResults: "لا توجد نتائج",
      status: { new: "جديد", pending: "قيد الانتظار", reviewed: "تمت المراجعة", closed: "مغلق" }
    },
    blogs: {
      title: "إدارة المدونات",
      subtitle: "إدارة المدونات متعددة اللغات وفقرات المحتوى.",
      addNew: "إضافة مدونة جديدة",
      searchPlaceholder: "ابحث عن مدونة بواسطة العنوان...",
      table: {
        banner: "الصورة الرئيسية",
        titleAr: "العنوان (العربية)",
        titleEn: "العنوان (الإنجليزية)",
        createdAt: "تاريخ الإنشاء",
        actions: "الإجراءات"
      },
      loading: "جاري تحميل المدونات...",
      noBlogs: "لا توجد مدونات",
      details: {
        title: "تفاصيل المدونة",
        description: "عرض التفاصيل الكاملة للمدونة رقم",
        mainBanner: "الصورة الرئيسية",
        blogTitles: "عناوين المدونة (5 لغات)",
        languages: {
          ar: "العربية",
          en: "الإنجليزية",
          fr: "الفرنسية",
          es: "الإسبانية",
          tr: "التركية"
        },
        dynamicParagraphs: "الفقرات الديناميكية",
        paragraph: "الفقرة",
        paragraphImage: "صورة الفقرة",
        titlesPerLanguage: "العناوين حسب اللغة",
        contentPerLanguage: "المحتوى حسب اللغة"
      },
      delete: {
        confirm: "هل أنت متأكد من حذف هذه المدونة؟"
      },
      createBlog: {
        back: "رجوع",
        saveBlog: "حفظ المدونة",
        saving: "جاري الحفظ...",
        mainSetup: "1. إعداد المدونة الرئيسية",
        blogTitleLabel: "عنوان المدونة",
        enterTitleIn: "أدخل العنوان باللغة",
        mainBannerLabel: "الصورة الرئيسية *",
        paragraphsSetup: "2. إعداد فقرات المدونة",
        addParagraph: "إضافة الفقرة التالية",
        paragraphForm: "نموذج الفقرة رقم",
        paragraphImageLabel: "صورة الفقرة (اختياري)",
        contentLayer: "طبقة المحتوى بـ",
        subheadingPh: "عنوان فرعي",
        contentTextLabel: "نص المحتوى",
        writeBodyPh: "اكتب محتوى الفقرة...",
        alertBannerRequired: "يرجى تحميل صورة الغلاف الرئيسية",
        alertSuccess: "تم إنشاء المدونة بنجاح!",
        alertError: "حدث خطأ ما، يرجى المحاولة مرة أخرى"
      }
    }
  }
};
const I18nContext = createContext(null);
function getNested(obj, path) {
  return path.split(".").reduce((acc, k) => acc != null ? acc[k] : void 0, obj) ?? path;
}
function I18nProvider({ children }) {
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("megt-lang") || "en";
    setLangState(stored);
  }, []);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem("megt-lang", lang);
  }, [lang]);
  const value = {
    lang,
    setLang: setLangState,
    t: (path) => getNested(translations[lang], path),
    dir: lang === "ar" ? "rtl" : "ltr"
  };
  return /* @__PURE__ */ jsx(I18nContext.Provider, { value, children });
}
function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => {
          router2.invalidate();
          reset();
        },
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Try again"
      }
    ) })
  ] }) });
}
const Route$a = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Megt Logistics — Admin Dashboard" },
      { name: "description", content: "Admin dashboard for Megt Logistics — manage quote and contact requests." }
    ],
    links: [{ rel: "stylesheet", href: appCss }]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$a.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(ThemeProvider, { children: /* @__PURE__ */ jsxs(I18nProvider, { children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, { richColors: true, position: "top-right" })
  ] }) }) });
}
const $$splitComponentImporter$9 = () => import("./login-BvVtoMok.js");
const Route$9 = createFileRoute("/login")({
  head: () => ({
    meta: [{
      title: "Sign in — Megt Logistics"
    }, {
      name: "description",
      content: "Sign in to the Megt Logistics admin dashboard."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./_dashboard-CZX9ZYi4.js");
const Route$8 = createFileRoute("/_dashboard")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./_dashboard.index-BtBdGmr6.js");
const Route$7 = createFileRoute("/_dashboard/")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./_dashboard.quotes-BZlxyww3.js");
const Route$6 = createFileRoute("/_dashboard/quotes")({
  head: () => ({
    meta: [{
      title: "Quote Requests — Megt"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./_dashboard.contact-requests-H_ojyrd9.js");
const Route$5 = createFileRoute("/_dashboard/contact-requests")({
  head: () => ({
    meta: [{
      title: "Contact Requests — Megt"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./_dashboard.contact-info-AE8UTmWC.js");
const Route$4 = createFileRoute("/_dashboard/contact-info")({
  head: () => ({
    meta: [{
      title: "Contact Info — Megt"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./_dashboard.blogs-cr copy-L2iZsqq3.js");
const Route$3 = createFileRoute("/_dashboard/blogs-cr copy")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./_dashboard.blogs-cr-X1C9_xAX.js");
const Route$2 = createFileRoute("/_dashboard/blogs-cr")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./_dashboard.blogs-DnhZktBK.js");
const Route$1 = createFileRoute("/_dashboard/blogs")({
  head: () => ({
    meta: [{
      title: "Blogs Management — Megt"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./_dashboard.agent-requests-CS5OcAgP.js");
const Route = createFileRoute("/_dashboard/agent-requests")({
  head: () => ({
    meta: [{
      title: "Agent Requests — Megt"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const LoginRoute = Route$9.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$a
});
const DashboardRoute = Route$8.update({
  id: "/_dashboard",
  getParentRoute: () => Route$a
});
const DashboardIndexRoute = Route$7.update({
  id: "/",
  path: "/",
  getParentRoute: () => DashboardRoute
});
const DashboardQuotesRoute = Route$6.update({
  id: "/quotes",
  path: "/quotes",
  getParentRoute: () => DashboardRoute
});
const DashboardContactRequestsRoute = Route$5.update({
  id: "/contact-requests",
  path: "/contact-requests",
  getParentRoute: () => DashboardRoute
});
const DashboardContactInfoRoute = Route$4.update({
  id: "/contact-info",
  path: "/contact-info",
  getParentRoute: () => DashboardRoute
});
const DashboardBlogsCrcopyRoute = Route$3.update({
  id: "/blogs-cr copy",
  path: "/blogs-cr copy",
  getParentRoute: () => DashboardRoute
});
const DashboardBlogsCrRoute = Route$2.update({
  id: "/blogs-cr",
  path: "/blogs-cr",
  getParentRoute: () => DashboardRoute
});
const DashboardBlogsRoute = Route$1.update({
  id: "/blogs",
  path: "/blogs",
  getParentRoute: () => DashboardRoute
});
const DashboardAgentRequestsRoute = Route.update({
  id: "/agent-requests",
  path: "/agent-requests",
  getParentRoute: () => DashboardRoute
});
const DashboardRouteChildren = {
  DashboardAgentRequestsRoute,
  DashboardBlogsRoute,
  DashboardBlogsCrRoute,
  DashboardBlogsCrcopyRoute,
  DashboardContactInfoRoute,
  DashboardContactRequestsRoute,
  DashboardQuotesRoute,
  DashboardIndexRoute
};
const DashboardRouteWithChildren = DashboardRoute._addFileChildren(
  DashboardRouteChildren
);
const rootRouteChildren = {
  DashboardRoute: DashboardRouteWithChildren,
  LoginRoute
};
const routeTree = Route$a._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  useTheme as a,
  router as r,
  translations as t,
  useI18n as u
};
//# sourceMappingURL=router-DyLYbeIZ.js.map
