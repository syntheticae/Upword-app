import type { InputHTMLAttributes } from "react";
import { CalendarDays, Clock } from "lucide-react";

const dateFormat = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" });

export function DateTimeField({ type, value, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value"> & {
  type: "date" | "time"; value: string;
}) {
  const Icon = type === "date" ? CalendarDays : Clock;
  const date = type === "date" && value ? new Date(`${value}T12:00:00`) : undefined;
  const text = type === "time" ? value : date && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : "";
  return (
    <span className={`field-input datetime-field${className ? ` ${className}` : ""}`}>
      <span className={text ? undefined : "mut"} aria-hidden="true">{text || (type === "date" ? "Pilih tanggal" : "Tanpa jam")}</span>
      <Icon className="i" aria-hidden="true" />
      <input {...props} type={type} value={value} />
    </span>
  );
}
