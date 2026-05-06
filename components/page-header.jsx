import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";

/**
 * Reusable page header component with back button and title
 *
 * @param {React.ReactNode} props.icon - Icon component to display next to the title
 * @param {string} props.title - Page title
 * @param {string} props.backLink - URL to navigate back to (defaults to home)
 * @param {string} props.backLabel - Text for the back link (defaults to "Back to Home")
 */
export function PageHeader({
  icon,
  title,
  backLink = "/",
  backLabel = "Back to Home",
}) {
  return (
    <div className="flex flex-col gap-6 mb-12">
      <Link href={backLink}>
        <Button
          variant="outline"
          size="sm"
          className="group border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 rounded-lg h-9 px-4 transition-all text-xs font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5 mr-2 group-hover:-translate-x-1 transition-transform" />
          {backLabel}
        </Button>
      </Link>
      <div className="flex items-center gap-4">
        {icon && (
          <div className="text-blue-600 bg-blue-50 p-3 rounded-2xl border border-blue-100 shadow-sm">
            {React.cloneElement(icon, {
              className: "h-8 w-8",
            })}
          </div>
        )}
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight leading-none capitalize">{title} Specialists</h1>
      </div>
    </div>
  );
}
