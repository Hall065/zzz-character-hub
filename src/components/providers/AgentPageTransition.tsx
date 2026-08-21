"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";

export type AgentTransitionPayload = {
  href: string;
  demoSrc: string;
  codename: string;
  primary: string;
};

type Ctx = {
  start: (payload: AgentTransitionPayload) => void;
  busy: boolean;
};

const AgentPageTransitionContext = createContext<Ctx | null>(null);

const ENTER_MS = 380;
const HOLD_MS = 4200;
const LEAVE_MS = 480;

export function useAgentPageTransition() {
  const ctx = useContext(AgentPageTransitionContext);
  if (!ctx) {
    throw new Error(
      "useAgentPageTransition must be used within AgentPageTransitionProvider",
    );
  }
  return ctx;
}

export function AgentPageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [payload, setPayload] = useState<AgentTransitionPayload | null>(null);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const busyRef = useRef(false);
  const navigatedRef = useRef(false);
  const targetHrefRef = useRef<string | null>(null);
  const canFinishAtRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const leaveTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current != null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const unlock = useCallback(() => {
    document.documentElement.style.removeProperty("overflow");
    busyRef.current = false;
    navigatedRef.current = false;
    targetHrefRef.current = null;
    canFinishAtRef.current = 0;
  }, []);

  const finish = useCallback(() => {
    setVisible(false);
    clearLeaveTimer();
    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      setPayload(null);
      unlock();
    }, LEAVE_MS);
  }, [clearLeaveTimer, unlock]);

  useEffect(() => setMounted(true), []);

  useEffect(
    () => () => {
      clearTimers();
      clearLeaveTimer();
    },
    [clearTimers, clearLeaveTimer],
  );

  const start = useCallback(
    (next: AgentTransitionPayload) => {
      // Always allow a fresh start — previous leave timers must not block clicks.
      clearTimers();
      clearLeaveTimer();
      unlock();

      // Cinematic Short Demo is intentional — keep full hold even with reduced motion.
      const hold = HOLD_MS;
      const minShow = ENTER_MS + hold;

      busyRef.current = true;
      navigatedRef.current = false;
      targetHrefRef.current = next.href;
      canFinishAtRef.current = Date.now() + minShow;
      document.documentElement.style.overflow = "hidden";
      setVisible(false);
      setPayload(next);
      // Double rAF so the browser paints opacity 0 before fading in.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      router.prefetch(next.href);

      const navId = window.setTimeout(() => {
        if (navigatedRef.current) return;
        navigatedRef.current = true;
        router.push(next.href);
      }, minShow);
      timersRef.current.push(navId);

      const safetyId = window.setTimeout(() => {
        if (busyRef.current) finish();
      }, minShow + 4000);
      timersRef.current.push(safetyId);
    },
    [clearLeaveTimer, clearTimers, finish, router, unlock],
  );

  useEffect(() => {
    if (!payload || !visible || !targetHrefRef.current) return;
    const target = targetHrefRef.current;
    const arrived =
      pathname === target || pathname.startsWith(`${target}/`);
    if (!arrived) return;

    const wait = Math.max(0, canFinishAtRef.current - Date.now());
    const id = window.setTimeout(finish, wait + 180);
    timersRef.current.push(id);
    return () => window.clearTimeout(id);
  }, [pathname, payload, visible, finish]);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !targetHrefRef.current) return;
      canFinishAtRef.current = 0;
      if (!navigatedRef.current) {
        navigatedRef.current = true;
        router.push(targetHrefRef.current);
      }
      finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [payload, router, finish]);

  const value = useMemo(
    () => ({ start, busy: Boolean(payload) }),
    [start, payload],
  );

  return (
    <AgentPageTransitionContext.Provider value={value}>
      {children}
      {mounted && payload
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Opening ${payload.codename} dossier`}
              className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black"
              style={{
                opacity: visible ? 1 : 0,
                transition: `opacity ${visible ? ENTER_MS : LEAVE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                pointerEvents: "auto",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  transform: visible ? "scale(1)" : "scale(1.06)",
                  opacity: visible ? 1 : 0.4,
                  transition:
                    "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={payload.demoSrc}
                  src={`${payload.demoSrc}?t=${encodeURIComponent(payload.codename)}`}
                  alt=""
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/55" />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${payload.primary}, transparent)`,
                }}
              />

              <div className="relative z-10 px-6 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-white/55">
                  Short Demo
                </p>
                <p
                  className="mt-3 font-[family-name:var(--font-cinema)] text-5xl uppercase tracking-[0.08em] text-white md:text-7xl"
                  style={{ textShadow: `0 0 40px ${payload.primary}66` }}
                >
                  {payload.codename}
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
                  Esc to skip
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </AgentPageTransitionContext.Provider>
  );
}
