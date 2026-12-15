"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Users, Newspaper, CalendarDays, Trees, MapPin } from "lucide-react";
import SpotManagement from "./streetspots/spot-management";
import UserManagement from "./users/user-management";
import EventForm from "@/src/app/admin-panel/components/events/page";
import ArticleManagement from "./articles/article-management";
import SkateparkManagement from "./skateparks/skatepark-management";

type Tab = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  content?: React.ReactNode;
  bare?: boolean;
};

const tabs: Tab[] = [
  {
    id: "users",
    label: "Users",
    description: "Review accounts, roles and activity.",
    icon: Users,
    content: <UserManagement />,
  },
  {
    id: "articles",
    label: "Articles",
    description: "Publish and edit articles.",
    icon: Newspaper,
    content: <ArticleManagement />,
  },
  {
    id: "events",
    label: "Events",
    description: "Manage upcoming and past events.",
    icon: CalendarDays,
    content: <EventForm />,
  },
  {
    id: "skateparks",
    label: "Skateparks",
    description: "Keep skatepark listings accurate.",
    icon: Trees,
    content: <SkateparkManagement />,
  },
  {
    id: "spots",
    label: "Street spots",
    description: "Review, approve or decline submitted street spots.",
    icon: MapPin,
    content: <SpotManagement />,
    bare: true,
  },
];

export default function AdminPanel() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="min-h-screen w-full bg-main-background pb-20">
      <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-6 px-3 pt-10 sm:px-6 sm:pt-16 md:flex-row md:items-start">
        <nav
          aria-label="Admin sections"
          className="w-full shrink-0 md:sticky md:top-24 md:w-64"
        >
          <div className="rounded-2xl border border-gray-200/80 bg-white/80 p-1.5 shadow-sm backdrop-blur">
            <ul
              role="tablist"
              aria-orientation="vertical"
              className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map(({ id, label, icon: Icon }) => {
                const isActive = id === activeId;
                return (
                  <li key={id} className="shrink-0 md:shrink">
                    <button
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${id}`}
                      onClick={() => setActiveId(id)}
                      className={`group flex w-full items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/30 md:px-3.5 md:py-2.5 ${
                        isActive
                          ? "bg-gray-900 text-white shadow-sm"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive
                            ? "text-white"
                            : "text-gray-400 group-hover:text-gray-700"
                        }`}
                        aria-hidden
                      />
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        <main
          id={`panel-${active.id}`}
          role="tabpanel"
          className="min-w-0 flex-1"
        >
          <header className="mb-5 px-1">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              {active.label}
            </h1>
            <p className="mt-1 text-sm text-gray-500">{active.description}</p>
          </header>

          <section className={active.bare ? "" : "p-4 shadow-sm sm:p-6"}>
            {active.content ?? <EmptyState tab={active} />}
          </section>
        </main>
      </div>
    </div>
  );
}

function EmptyState({ tab }: { tab: Tab }) {
  const Icon = tab.icon;
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <Icon className="h-5 w-5 text-gray-500" aria-hidden />
      </div>
      <h2 className="text-base font-medium text-gray-900">
        {tab.label} management isn’t built yet
      </h2>
      <p className="mt-1 max-w-sm text-sm text-gray-500">
        This section is empty for now. Once it’s ready, you’ll manage{" "}
        {tab.label.toLowerCase()} here.
      </p>
    </div>
  );
}
