import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center bg-[#102D45] text-white border border-[#B69A5A]/40 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0A1E2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A5A]"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
