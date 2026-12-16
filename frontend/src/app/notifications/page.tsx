"use client";

import Link from "next/link";
import { useAuthContext } from "../../context/auth-context";
import {
  useFetchNotifications,
  useFetchUnreadCount,
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
} from "../../services/notification-service";

export default function NotificationsPage() {
  const { user, isLoading } = useAuthContext();
  const { data: notifications = [], isError } = useFetchNotifications(user?.id);
  const { data: unreadCount = 0 } = useFetchUnreadCount(user?.id);
  const { mutate: markRead } = useMarkNotificationRead();
  const { mutate: markAllRead } = useMarkAllNotificationsRead();

  if (isLoading) return null;

  if (!user) {
    return (
      <div className="mt-24 text-center">
        <p className="mb-4 text-white/60">Please login to see notifications</p>
        <Link
          href="/login"
          className="rounded-xl bg-brand px-4 py-2 font-semibold text-black"
        >
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center px-2 pt-12">
      <div className="w-full max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          {unreadCount > 0 && (
            <button
              onClick={() => markAllRead()}
              className="cursor-pointer text-brand"
            >
              Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="py-10 text-center text-white/40">
            {isError ? "Couldn't load notifications" : "No notifications yet"}
          </div>
        ) : (
          <ul className="divide-y divide-[#2a2a2a]">
            {notifications.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => !n.read && markRead(n.id)}
                  className="block w-full cursor-pointer px-2 py-4 text-left hover:bg-[#1a1a1a]"
                >
                  <span
                    className={`block ${
                      n.read ? "text-white/50" : "font-semibold text-white"
                    }`}
                  >
                    {n.title}
                  </span>
                  <span className="block text-white/60">{n.message}</span>
                  <time className="text-[12px] text-white/40">
                    {new Date(n.createdAt).toLocaleDateString()}
                  </time>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
