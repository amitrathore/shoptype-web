import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function HelpLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="section-inner">{children}</div>
      </main>
      <Footer />
    </>
  );
}
