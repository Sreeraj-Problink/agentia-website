import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const iconSizes = {
    sm: "h-7 w-7 rounded-lg",
    md: "h-8 w-8 rounded-lg",
    lg: "h-10 w-10 rounded-xl",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSizes[size]} flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-sm shadow-blue-600/25`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4/6 w-4/6"
          aria-hidden="true"
        >
          <path
            d="M12 3L4 19H8.2L9.8 15.5H14.2L15.8 19H20L12 3ZM10.9 12.6L12 10.1L13.1 12.6H10.9Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <span
        className={`${textSizes[size]} font-bold tracking-tight ${
          variant === "light" ? "text-white" : "text-slate-900"
        }`}
      >
        agentia
      </span>
    </div>
  );
}
