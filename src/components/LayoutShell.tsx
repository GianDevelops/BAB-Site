"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadPopup from "@/components/LeadPopup";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLandingPage = pathname.startsWith("/lp");

  if (isLandingPage) {
    return <>{children}</>;
  }

  return (
    <>
      {/* data-site-chrome parts are hidden in ad mode (?ad=1 on area pages) */}
      <div data-site-chrome className="contents"><Navbar /></div>
      <main className="flex-1">{children}</main>
      <div data-site-chrome className="contents"><Footer /></div>
      <div data-site-chrome className="contents"><LeadPopup /></div>
    </>
  );
}
