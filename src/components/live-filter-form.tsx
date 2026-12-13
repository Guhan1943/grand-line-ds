"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";

/**
 * A GET filter form that applies itself: typing or choosing an option updates the URL (and so the
 * server-rendered results) after a short pause. The submit button stays for use without JavaScript.
 */
/** Selects, radios and checkboxes apply at once; typing waits for a pause. */
function isChoice(target: EventTarget) {
  const element = target as HTMLInputElement;
  return element.tagName === "SELECT" || element.type === "radio" || element.type === "checkbox";
}

export function LiveFilterForm({ children, className, label, role }: { children: ReactNode; className?: string; label: string; role?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [pending, startTransition] = useTransition();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Hide the fallback submit button once the form can apply itself.
    const id = window.requestAnimationFrame(() => setHydrated(true));
    return () => { window.cancelAnimationFrame(id); window.clearTimeout(timer.current); };
  }, []);

  function apply(delay: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (!form.current) return;
      const params = new URLSearchParams();
      for (const [key, value] of new FormData(form.current)) {
        if (typeof value === "string" && value.trim()) params.set(key, value.trim());
      }
      const query = params.toString();
      startTransition(() => router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false }));
    }, delay);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    apply(0);
  }

  return (
    <form
      action={pathname}
      aria-busy={pending || undefined}
      aria-label={label}
      className={className}
      data-live={hydrated || undefined}
      method="get"
      onChange={(event) => apply(isChoice(event.target) ? 0 : 250)}
      onInput={(event) => { if ((event.target as HTMLElement).tagName === "INPUT" && !isChoice(event.target)) apply(250); }}
      onSubmit={submit}
      ref={form}
      role={role}
    >
      {children}
      <span aria-hidden="true" className="live-filter-status" data-pending={pending || undefined}>{pending ? "Updating…" : ""}</span>
    </form>
  );
}
