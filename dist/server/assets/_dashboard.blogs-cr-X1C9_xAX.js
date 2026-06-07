import { jsxs, jsx } from "react/jsx-runtime";
import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Save, Plus, Trash } from "lucide-react";
import { B as Button } from "./button-DjOZMqFS.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-CVDnmg2p.js";
import { I as Input } from "./input-D_U8fI25.js";
import { T as Textarea } from "./textarea-F69quoCd.js";
import axios from "axios";
import { t as translations } from "./router-DyLYbeIZ.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
const LANGUAGES = [{
  code: "en",
  name: "EN"
}, {
  code: "ar",
  name: "AR"
}, {
  code: "fr",
  name: "FR"
}, {
  code: "de",
  name: "DE"
}, {
  code: "tr",
  name: "TR"
}];
function CreateBlogPage() {
  const [currentLang] = useState("ar");
  const t = translations[currentLang].blogs.createBlog;
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [blogTitle, setBlogTitle] = useState({
    en: "",
    ar: "",
    fr: "",
    de: "",
    tr: ""
  });
  const [bannerImage, setBannerImage] = useState(null);
  const [paragraphs, setParagraphs] = useState([{
    title: {
      en: "",
      ar: "",
      fr: "",
      de: "",
      tr: ""
    },
    content: {
      en: "",
      ar: "",
      fr: "",
      de: "",
      tr: ""
    },
    imageFile: null
  }]);
  const handleAddParagraph = () => {
    setParagraphs([...paragraphs, {
      title: {
        en: "",
        ar: "",
        fr: "",
        de: "",
        tr: ""
      },
      content: {
        en: "",
        ar: "",
        fr: "",
        de: "",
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
      alert(t.alertBannerRequired);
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
      const response = await axios.post("https://ba7ary.draconiccode.com/public/api/blogs", formData, {
        headers: {
          Accept: "application/json",
          Authorization: token ? `Bearer ${token}` : ""
        }
      });
      console.log(response);
      if (response.status !== 200 && response.status !== 201) throw new Error(t.alertError);
      alert(t.alertSuccess);
      router.history.push("/blogs");
    } catch (error) {
      console.error(error);
      alert(t.alertError);
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6 max-w-5xl mx-auto pb-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs(Button, { variant: "outline", type: "button", onClick: () => router.history.back(), className: "gap-2", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }),
        " ",
        t.back
      ] }),
      /* @__PURE__ */ jsxs(Button, { type: "submit", disabled: submitting, className: "gap-2 bg-emerald-600 hover:bg-emerald-700 text-white", children: [
        /* @__PURE__ */ jsx(Save, { className: "h-4 w-4" }),
        " ",
        submitting ? t.saving : t.saveBlog
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "shadow-sm", children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-xl text-primary", children: t.mainSetup }) }),
      /* @__PURE__ */ jsx(CardContent, { className: "space-y-6", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        LANGUAGES.map((lang) => /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("label", { className: "text-sm font-medium", children: [
            t.blogTitleLabel,
            " (",
            lang.name,
            ") *"
          ] }),
          /* @__PURE__ */ jsx(Input, { required: true, value: blogTitle[lang.code], onChange: (e) => setBlogTitle({
            ...blogTitle,
            [lang.code]: e.target.value
          }), placeholder: `${t.enterTitleIn} ${lang.name}`, className: lang.code === "ar" ? "direction-rtl" : "" })
        ] }, lang.code)),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-sm font-medium", children: t.mainBannerLabel }),
          /* @__PURE__ */ jsx(Input, { type: "file", accept: "image/*", required: true, onChange: (e) => setBannerImage(e.target.files?.[0] || null) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold text-slate-800", children: t.paragraphsSetup }),
        /* @__PURE__ */ jsxs(Button, { type: "button", onClick: handleAddParagraph, variant: "secondary", className: "gap-1 text-xs", children: [
          /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
          " ",
          t.addParagraph
        ] })
      ] }),
      paragraphs.map((paragraph, index) => /* @__PURE__ */ jsxs(Card, { className: "border-l-4 border-l-primary shadow-sm relative", children: [
        /* @__PURE__ */ jsxs(CardHeader, { className: "flex flex-row items-center justify-between bg-muted/20 pb-2", children: [
          /* @__PURE__ */ jsxs(CardTitle, { className: "text-sm font-bold text-muted-foreground", children: [
            t.paragraphForm,
            " #",
            index + 1
          ] }),
          paragraphs.length > 1 && /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => handleRemoveParagraph(index), className: "text-destructive hover:bg-destructive/10 p-1 h-8", children: /* @__PURE__ */ jsx(Trash, { className: "h-4 w-4" }) })
        ] }),
        /* @__PURE__ */ jsxs(CardContent, { className: "pt-4 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-xs font-semibold", children: t.paragraphImageLabel }),
            /* @__PURE__ */ jsx(Input, { type: "file", accept: "image/*", onChange: (e) => updateParagraphImage(index, e.target.files?.[0] || null) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-6 border-t pt-4", children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxs("div", { className: "p-3 rounded-lg bg-slate-50/50 border space-y-3", children: [
            /* @__PURE__ */ jsxs("span", { className: "text-xs font-bold text-indigo-600 block", children: [
              lang.name,
              " ",
              t.contentLayer
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "md:col-span-1 space-y-1", children: [
                /* @__PURE__ */ jsxs("label", { className: "text-xs", children: [
                  t.blogTitleLabel,
                  " (",
                  lang.code.toUpperCase(),
                  ")"
                ] }),
                /* @__PURE__ */ jsx(Input, { required: true, value: paragraph.title[lang.code], onChange: (e) => updateParagraphText(index, "title", lang.code, e.target.value), placeholder: t.subheadingPh, className: lang.code === "ar" ? "direction-rtl text-xs" : "text-xs" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "md:col-span-2 space-y-1", children: [
                /* @__PURE__ */ jsxs("label", { className: "text-xs", children: [
                  t.contentTextLabel,
                  " (",
                  lang.code.toUpperCase(),
                  ")"
                ] }),
                /* @__PURE__ */ jsx(Textarea, { required: true, value: paragraph.content[lang.code], onChange: (e) => updateParagraphText(index, "content", lang.code, e.target.value), placeholder: t.writeBodyPh, className: lang.code === "ar" ? "direction-rtl text-xs" : "text-xs", rows: 2 })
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
//# sourceMappingURL=_dashboard.blogs-cr-X1C9_xAX.js.map
