"use client";
import Link from "next/link";

export default function SectionLink({ id, label, className }: { id: string; label: string; className: string }) {
  return (
    <Link
      className={className}
      href={`/About#${id}`}
      onClick={() => {
        if (location.pathname === "/About" && location.hash === `#${id}`) {
          document.getElementById(id)?.scrollIntoView();
        }
      }}
    >
      {label}
    </Link>
  );
}
