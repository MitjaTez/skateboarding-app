"use client";

import { useEffect, useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./Calendar.css";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "@/src/components/loader/Loader";
import { useFetchEvents } from "@/src/services/event-service";
import Text from "@/src/components/text/Text";

interface CalendarEvent {
  date: Date;
  title: string | null;
  message: string;
}

interface SelectedDay {
  date: Date;
  events: CalendarEvent[];
}

// Build the date from its parts so timezones can't shift the day
const parseLocalDate = (value: string): Date => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

const EventModal = ({
  day,
  onClose,
}: {
  day: SelectedDay;
  onClose: () => void;
}) => {
  useEffect(() => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleBackDropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <motion.div
      onClick={handleBackDropClick}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-white/8 bg-[#1a1a1a] p-6 text-center shadow-2xl sm:w-[90%] sm:max-w-[800px] sm:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-all duration-200 hover:rotate-90 hover:border-white/20 hover:text-white sm:right-4 sm:top-4"
        >
          ✕
        </button>

        <div className="mb-6 inline-block rounded-xl border border-accent/25 bg-accent/10 px-5 py-2">
          <Text
            name="D/22 Medium"
            color="text-accent"
            className="text-base sm:text-xl"
          >
            {day.date.toDateString()}
          </Text>
        </div>

        <div className="flex flex-col gap-6">
          {day.events.map((event, index) => (
            <div
              key={index}
              className={
                index > 0 ? "border-t border-white/10 pt-6" : undefined
              }
            >
              {event.title && (
                <div className="mb-2">
                  <Text
                    name="D/22 Medium"
                    color="text-main-title-color"
                    className="text-lg sm:text-xl"
                  >
                    {event.title}
                  </Text>
                </div>
              )}
              <Text
                name="D/16 Regular"
                color="text-secondary-title-color"
                className="text-sm sm:text-base"
              >
                {event.message}
              </Text>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export function Calendar() {
  const [selectedDay, setSelectedDay] = useState<SelectedDay | null>(null);
  const [mounted, setMounted] = useState(false);
  const { data: eventData, isLoading, isError } = useFetchEvents();

  useEffect(() => {
    setMounted(true);
  }, []);

  const events: CalendarEvent[] = useMemo(
    () =>
      Array.isArray(eventData)
        ? eventData.map((e) => ({
            date: parseLocalDate(e.date),
            title: e.title,
            message: e.description,
          }))
        : [],
    [eventData],
  );

  // Several events can share a date, so keep a list per day
  const eventMap = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach((e) => {
      const key = toKey(e.date);
      map.set(key, [...(map.get(key) ?? []), e]);
    });
    return map;
  }, [events]);

  const findEvents = (day: Date) => eventMap.get(toKey(day)) ?? [];

  const handleDayClick = (day: Date) => {
    const dayEvents = findEvents(day);
    if (dayEvents.length > 0) setSelectedDay({ date: day, events: dayEvents });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 12, mass: 0.8 }}
      viewport={{ once: true, amount: 0.5 }}
      className="relative flex min-h-[22rem] max-h-[22rem] w-full max-w-[30rem] flex-col justify-center gap-4 rounded-2xl border border-white/8 bg-[#1a1a1a] p-3"
    >
      {isLoading && <Loader />}

      {isError && (
        <p className="text-center text-sm text-red-400">
          Couldn&apos;t load events.
        </p>
      )}

      <div className="flex-1 overflow-hidden">
        {mounted ? (
          <DayPicker
            className="rdp-root flex w-full justify-center"
            mode="single"
            modifiers={{
              marked: (date) => findEvents(date).length > 0,
            }}
            modifiersClassNames={{
              marked: "marked-day",
              selected: "border-none",
            }}
            onDayClick={handleDayClick}
          />
        ) : (
          <div className="h-[18rem]" />
        )}
      </div>

      <AnimatePresence>
        {selectedDay && (
          <EventModal day={selectedDay} onClose={() => setSelectedDay(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
