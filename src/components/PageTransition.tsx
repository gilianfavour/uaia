'use client';

import { ReactNode, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [key, setKey] = useState(pathname);
  const [showBar, setShowBar] = useState(false);
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    if (pathname !== key) {
      // Show progress bar
      setShowBar(true);
      setBarWidth(30);
      
      const t1 = setTimeout(() => setBarWidth(70), 100);
      const t2 = setTimeout(() => setBarWidth(90), 300);
      const t3 = setTimeout(() => {
        setBarWidth(100);
        setDisplayChildren(children);
        setKey(pathname);
      }, 350);
      const t4 = setTimeout(() => setShowBar(false), 650);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    } else {
      setDisplayChildren(children);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, children]);

  return (
    <>
      {/* Top progress bar */}
      {showBar && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 z-[9999] h-[3px] bg-brand-green shadow-[0_0_10px_var(--brand-green)] transition-all duration-300 ease-out"
          style={{ width: `${barWidth}%` }}
        />
      )}

      {/* Page content with fade-in */}
      <div key={key} className="page-transition">
        {displayChildren}
      </div>
    </>
  );
}
