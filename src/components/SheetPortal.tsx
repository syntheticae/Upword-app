import type { ReactNode } from "react";
import { createPortal } from "react-dom";

export function SheetPortal({ children }: { children: ReactNode }) {
  const phone = typeof document === "undefined" ? null : document.querySelector(".phone");
  return phone ? createPortal(children, phone) : children;
}
