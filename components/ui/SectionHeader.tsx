import React from "react";
import Image from "next/image";

interface SectionHeaderProps {
  label?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={`${isCenter ? "text-center" : "text-left"} ${className}`}>
      {label && (
        <div
          className={`mb-3 flex items-center gap-[14px] ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <Image
            src="/images/hd-line.png"
            alt=""
            width={28}
            height={2}
            aria-hidden="true"
            className="h-[2px] w-[28px] shrink-0 object-contain"
          />
          <p className="font-mono font-medium not-italic text-[12px] leading-[14.4px] tracking-[1.08px] uppercase text-[#2D60FF]">
            {label}
          </p>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 lg:font-[family-name:var(--font-plus-jakarta)] lg:font-extrabold lg:not-italic lg:text-[54px] lg:leading-[57.24px] lg:tracking-[-1.89px] lg:text-[#0B1330]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base text-slate-500 lg:font-sans lg:font-normal lg:not-italic lg:text-[20px] lg:leading-[32px] lg:tracking-[0px] lg:text-[#4B5675]">
          {description}
        </p>
      )}
    </div>
  );
}
