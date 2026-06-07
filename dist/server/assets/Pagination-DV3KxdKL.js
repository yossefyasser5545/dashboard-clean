import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { c as cn, B as Button } from "./button-DjOZMqFS.js";
import { Search, ChevronRight, ChevronLeft } from "lucide-react";
import { I as Input } from "./input-D_U8fI25.js";
import { u as useI18n } from "./router-DyLYbeIZ.js";
const Table = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", { className: "relative w-full overflow-auto", children: /* @__PURE__ */ jsx("table", { ref, className: cn("w-full caption-bottom text-sm", className), ...props }) })
);
Table.displayName = "Table";
const TableHeader = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("thead", { ref, className: cn("[&_tr]:border-b", className), ...props }));
TableHeader.displayName = "TableHeader";
const TableBody = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tbody", { ref, className: cn("[&_tr:last-child]:border-0", className), ...props }));
TableBody.displayName = "TableBody";
const TableFooter = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  "tfoot",
  {
    ref,
    className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
    ...props
  }
));
TableFooter.displayName = "TableFooter";
const TableRow = React.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(
    "tr",
    {
      ref,
      className: cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  )
);
TableRow.displayName = "TableRow";
const TableHead = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  "th",
  {
    ref,
    className: cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableHead.displayName = "TableHead";
const TableCell = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  "td",
  {
    ref,
    className: cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableCell.displayName = "TableCell";
const TableCaption = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("caption", { ref, className: cn("mt-4 text-sm text-muted-foreground", className), ...props }));
TableCaption.displayName = "TableCaption";
function SearchInput({
  value,
  onChange,
  placeholder
}) {
  return /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:max-w-xs", children: [
    /* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
    /* @__PURE__ */ jsx(
      Input,
      {
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        className: "ps-9"
      }
    )
  ] });
}
function Pagination({
  page,
  pageCount,
  onPageChange
}) {
  const { t, dir } = useI18n();
  const Prev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const Next = dir === "rtl" ? ChevronLeft : ChevronRight;
  const pages = Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
    const start = Math.max(1, Math.min(page - 2, pageCount - 4));
    return start + i;
  }).filter((p) => p >= 1 && p <= pageCount);
  return /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
    /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
      t("common.page"),
      " ",
      page,
      " ",
      t("common.of"),
      " ",
      pageCount || 1
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsx(Button, { size: "icon", variant: "outline", disabled: page <= 1, onClick: () => onPageChange(page - 1), children: /* @__PURE__ */ jsx(Prev, { className: "h-4 w-4" }) }),
      pages.map((p) => /* @__PURE__ */ jsx(
        Button,
        {
          size: "sm",
          variant: p === page ? "default" : "outline",
          className: "min-w-9",
          onClick: () => onPageChange(p),
          children: p
        },
        p
      )),
      /* @__PURE__ */ jsx(Button, { size: "icon", variant: "outline", disabled: page >= pageCount, onClick: () => onPageChange(page + 1), children: /* @__PURE__ */ jsx(Next, { className: "h-4 w-4" }) })
    ] })
  ] });
}
export {
  Pagination as P,
  SearchInput as S,
  Table as T,
  TableHeader as a,
  TableRow as b,
  TableHead as c,
  TableBody as d,
  TableCell as e
};
//# sourceMappingURL=Pagination-DV3KxdKL.js.map
