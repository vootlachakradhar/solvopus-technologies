"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function FloatingCTA() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide on the project form page itself and admin
  if (pathname.startsWith("/start-a-project") || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 lg:hidden transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="border-t border-ink-100 bg-white/95 px-4 py-3 backdrop-blur-xl">
        <Link href="/start-a-project" className="btn-primary w-full">
          Start a Project
          <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </div>
  );
}
