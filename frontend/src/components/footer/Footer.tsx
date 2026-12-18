"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail } from "lucide-react";
import logo from "../../../public/logo.png";
import Text from "@/src/components/text/Text";

const EMAIL = "Skateslovenija25@gmail.com";

const LINK_GROUPS = [
  {
    title: "Useful",
    links: [
      { href: "/news", label: "News" },
      { href: "/skateshops", label: "Skateshops" },
      { href: "/form", label: "Submit a Spot" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/skateparks", label: "Skateparks" },
      { href: "/streetspots", label: "Street Spots" },
    ],
  },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[#0f0f0f]">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-6">
        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-12">
          <div className="col-span-2 flex flex-col items-start md:col-span-6">
            <Image
              src={logo}
              alt="Skateboarding Slovenija"
              className="mb-4 h-12 w-auto"
            />
            <p className="max-w-xs">
              <Text
                name="D/14 Regular"
                mobile="M/14 Regular"
                color="text-[#666666]"
              >
                Your ultimate guide to skateboarding in Slovenia.
              </Text>
            </p>

            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="mt-6 flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[#888888] transition-colors hover:border-brand/40 hover:text-white"
            >
              {copied ? (
                <Check size={16} className="text-green-500" />
              ) : (
                <Mail size={16} />
              )}
              <Text
                name="D/14 Regular"
                mobile="M/14 Regular"
                color="text-inherit"
                className="break-all"
              >
                {copied ? "Copied to clipboard!" : EMAIL}
              </Text>
            </button>
          </div>

          {LINK_GROUPS.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="md:col-span-3"
            >
              <Text
                name="D/Uppercase/12"
                mobile="M/Uppercase/11"
                color="text-white/30"
                className="mb-4 block"
              >
                {group.title}
              </Text>
              <ul className="flex flex-col gap-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1 text-[#888888] transition-colors hover:text-white"
                    >
                      <Text
                        name="D/14 Regular"
                        mobile="M/14 Regular"
                        color="text-inherit"
                      >
                        {link.label}
                      </Text>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 sm:flex-row sm:items-center">
          <Text
            name="D/12 Regular"
            mobile="M/14 Regular"
            color="text-[#666666]"
          >
            © {new Date().getFullYear()} Skateboarding Slovenija. All rights
            reserved.
          </Text>
          <Link
            href="/privacy-policy"
            className="text-[#666666] transition-colors hover:text-white"
          >
            <Text
              name="D/12 Regular"
              mobile="M/14 Regular"
              color="text-inherit"
            >
              Privacy Policy
            </Text>
          </Link>
        </div>
      </div>
    </footer>
  );
}
