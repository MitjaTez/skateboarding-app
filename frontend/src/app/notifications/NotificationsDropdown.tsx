"use client";

import Link from "next/link";
import { BellIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuthContext } from "@/src/context/auth-context";
import {
  useFetchNotifications,
  useFetchUnreadCount,
  useMarkNotificationRead,
} from "../../services/notification-service";

function Badge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-black">
      {count > 9 ? "9+" : count}
    </span>
  );
}

const getLabel = (count: number) =>
  count > 0 ? `Notifications, ${count} unread` : "Notifications";

export function NotificationLink() {
  const { user } = useAuthContext();
  const { data: unreadCount = 0 } = useFetchUnreadCount(user?.id);

  return (
    <Link
      href="/notifications"
      className="relative p-1"
      aria-label={getLabel(unreadCount)}
    >
      <BellIcon className="text-white" />
      <Badge count={unreadCount} />
    </Link>
  );
}

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { user } = useAuthContext();
  const {
    data: notifications = [],
    isError,
    refetch,
  } = useFetchNotifications(user?.id);
  const { data: unreadCount = 0 } = useFetchUnreadCount(user?.id);
  const { mutate: markRead } = useMarkNotificationRead();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => {
          if (!open) refetch();
          setOpen((prev) => !prev);
        }}
        className="link-corner-border relative cursor-pointer p-1"
        aria-expanded={open}
        aria-label={getLabel(unreadCount)}
      >
        <BellIcon className="text-main-title-color" />
        <Badge count={unreadCount} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 rounded-md border border-[#2a2a2a] bg-[#1a1a1a] p-1 shadow-lg">
          <p className="px-2 py-1.5 text-[18px] text-secondary-title-color">
            Notifications
          </p>
          <div className="my-1 h-px bg-[#2a2a2a]" />

          {notifications.length === 0 ? (
            <p className="px-2 py-6 text-center text-white/40">
              {isError ? "Couldn't load notifications" : "No notifications yet"}
            </p>
          ) : (
            <ul className="max-h-80 overflow-y-auto">
              {notifications.slice(0, 5).map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => !n.read && markRead(n.id)}
                    className="block w-full cursor-pointer rounded-sm px-2 py-2 text-left hover:bg-[#2a2a2a]"
                  >
                    <span
                      className={`block ${
                        n.read
                          ? "text-white/50"
                          : "font-semibold text-main-title-color"
                      }`}
                    >
                      {n.title}
                    </span>
                    <span className="block text-[14px] text-white/50">
                      {n.message}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="my-1 h-px bg-[#2a2a2a]" />
          <Link
            href="/notifications"
            onClick={() => setOpen(false)}
            className="block rounded-sm px-2 py-1.5 text-center text-brand hover:bg-[#2a2a2a]"
          >
            See all
          </Link>
        </div>
      )}
    </div>
  );
}
