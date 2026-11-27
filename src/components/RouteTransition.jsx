"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Wraps each page in the animated <main> and scrolls to the top on navigation.
// Re-keying on the pathname restarts the `page--enter` CSS animation, matching
// the old react-router AnimatedRoutes behavior.
export default function RouteTransition({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <main className="page page--enter" key={pathname}>
      {children}
    </main>
  );
}
