import { jsxs, jsx } from "react/jsx-runtime";
import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Save, Plus, Trash } from "lucide-react";
import { B as Button } from "./button-DjOZMqFS.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-CVDnmg2p.js";
import { I as Input } from "./input-D_U8fI25.js";
import { T as Textarea } from "./textarea-F69quoCd.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
const LANGUAGES = [{
  code: "ar",
  name: "Arabic"
}, {
  code: "en",
  name: "English"
}, {
  code: "fr",
  name: "French"
}, {
  code: "es",
  name: "Spanish"
}, {
  code: "tr",
  name: "Turkish"
}];
function CreateBlogPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [blogTitle, setBlogTitle] = useState({
    ar: "",
    en: "",
    fr: "",
    es: "",
    tr: ""
  });
  const [bannerImage, setBannerImage] = useState(null);
  const [paragraphs, setParagraphs] = useState([{
    title: {
      ar: "",
      en: "",
      fr: "",
      es: "",
      tr: ""
    },
    content: {
      ar: "",
      en: "",
      fr: "",
      es: "",
      tr: ""
    },
    imageFile: null
  }]);
  const handleAddParagraph = () => {
    setParagraphs([...paragraphs, {
      title: {
        ar: "",
        en: "",
        fr: "",
        es: "",
        tr: ""
      },
      content: {
        ar: "",
        en: "",
        fr: "",
        es: "",
        tr: ""
      },
      imageFile: null
    }]);
  };
  const handleRemoveParagraph = (index) => {
    setParagraphs(paragraphs.filter((_, i) => i !== index));
  };
  const updateParagraphText = (index, field, langCode, value) => {
    setParagraphs((prev) => prev.map((p, i) => {
      if (i !== index) return p;
      return {
        ...p,
        [field]: {
          ...p[field],
          [langCode]: value
        }
      };
    }));
  };
  const updateParagraphImage = (index, file) => {
    setParagraphs((prev) => prev.map((p, i) => i === index ? {
      ...p,
      imageFile: file
    } : p));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bannerImage) {
      alert("Please upload a main banner image");
      return;
    }
    try {
      setSubmitting(true);
      const token = localStorage.getItem("token");
      const formData = new FormData();
      LANGUAGES.forEach((lang) => {
        formData.append(`title[${lang.code}]`, blogTitle[lang.code]);
      });
      formData.append("banner_image", bannerImage);
      paragraphs.forEach((p, index) => {
        LANGUAGES.forEach((lang) => {
          formData.append(`paragraphs[${index}][title][${lang.code}]`, p.title[lang.code]);
          formData.append(`paragraphs[${index}][content][${lang.code}]`, p.content[lang.code]);
        });
        if (p.imageFile) {
          formData.append(`paragraphs[${index}][image]`, p.imageFile);
        }
      });
      const response = await fetch("https://ba7ary.draconiccode.com/public/api/v1/blogs", {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: token ? `Bearer ${token}` : ""
        },
        body: formData
      });
      if (!response.ok) throw new Error("Something went wrong");
      alert("Blog created successfully!");
      router.history.push("/_dashboard/blogs");
    } catch (error) {
      console.error(error);
      alert("Failed to submit blog.");
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6 max-w-5xl mx-auto pb-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs(Button, { variant: "outline", type: "button", onClick: () => router.history.back(), className: "gap-2", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }),
        " Back"
      ] }),
      /* @__PURE__ */ jsxs(Button, { type: "submit", disabled: submitting, className: "gap-2 bg-emerald-600 hover:bg-emerald-700 text-white", children: [
        /* @__PURE__ */ jsx(Save, { className: "h-4 w-4" }),
        " ",
        submitting ? "Saving..." : "Save Blog"
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "shadow-sm", children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-xl text-primary", children: "1. Main Blog Setup" }) }),
      /* @__PURE__ */ jsx(CardContent, { className: "space-y-6", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        LANGUAGES.map((lang) => /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("label", { className: "text-sm font-medium", children: [
            "Blog Title (",
            lang.name,
            ") *"
          ] }),
          /* @__PURE__ */ jsx(Input, { required: true, value: blogTitle[lang.code], onChange: (e) => setBlogTitle({
            ...blogTitle,
            [lang.code]: e.target.value
          }), placeholder: `Enter title in ${lang.name}`, className: lang.code === "ar" ? "direction-rtl" : "" })
        ] }, lang.code)),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-sm font-medium", children: "Main Banner Image *" }),
          /* @__PURE__ */ jsx(Input, { type: "file", accept: "image/*", required: true, onChange: (e) => setBannerImage(e.target.files?.[0] || null) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold text-slate-800", children: "2. Blog Paragraphs Setup" }),
        /* @__PURE__ */ jsxs(Button, { type: "button", onClick: handleAddParagraph, variant: "secondary", className: "gap-1 text-xs", children: [
          /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
          " Add Next Paragraph"
        ] })
      ] }),
      paragraphs.map((paragraph, index) => /* @__PURE__ */ jsxs(Card, { className: "border-l-4 border-l-primary shadow-sm relative", children: [
        /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between bg-muted/20 pb-2", children: [
          /* @__PURE__ */ jsxs(CardTitle, { className: "text-sm font-bold text-muted-foreground", children: [
            "Paragraph Form #",
            index + 1
          ] }),
          paragraphs.length > 1 && /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => handleRemoveParagraph(index), className: "text-destructive hover:bg-destructive/10 p-1 h-8", children: /* @__PURE__ */ jsx(Trash, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxs(CardContent, { className: "pt-4 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold", children: "Paragraph Image (Optional)" }),
            /* @__PURE__ */ jsx(Input, { type: "file", accept: "image/*", onChange: (e) => updateParagraphImage(index, e.target.files?.[0] || null) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-6 border-t pt-4", children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxs("div", { className: "p-3 rounded-lg bg-slate-50/50 border space-y-3", children: [
            /* @__PURE__ */ jsxs("span", { className: "text-xs font-bold text-indigo-600 block", children: [
              lang.name,
              " Content Layer"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "md:col-span-1 space-y-1", children: [
                /* @__PURE__ */ jsxs("label", { className: "text-xs", children: [
                  "Title (",
                  lang.code.toUpperCase(),
                  ")"
                ] }),
                /* @__PURE__ */ jsx(Input, { required: true, value: paragraph.title[lang.code], onChange: (e) => updateParagraphText(index, "title", lang.code, e.target.value), placeholder: "Subheading", className: lang.code === "ar" ? "direction-rtl text-xs" : "text-xs" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "md:col-span-2 space-y-1", children: [
                /* @__PURE__ */ jsxs("label", { className: "text-xs", children: [
                  "Content Text (",
                  lang.code.toUpperCase(),
                  ")"
                ] }),
                /* @__PURE__ */ jsx(Textarea, { required: true, value: paragraph.content[lang.code], onChange: (e) => updateParagraphText(index, "content", lang.code, e.target.value), placeholder: "Write paragraph body...", className: lang.code === "ar" ? "direction-rtl text-xs" : "text-xs", rows: 2 })
              ] })
            ] })
          ] }, lang.code)) })
        ] })
      ] }, index))
    ] })
  ] });
}
export {
  CreateBlogPage as component
};
//# sourceMappingURL=_dashboard.blogs-cr copy-L2iZsqq3.js.map
