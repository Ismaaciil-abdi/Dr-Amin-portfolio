"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, Facebook, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import aboutMeImage from "@/assets/about-image.jpeg";
import MyWork from "./mywork";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/amin-abdi-ismael-724617226/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.facebook.com/amin.abdirahman.117497",
    label: "Facebook",
    icon: Facebook,
  },
];

export default function AboutMe() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_28%,rgba(217,229,222,0.8),transparent_23rem),radial-gradient(circle_at_10%_88%,rgba(235,226,207,0.78),transparent_27rem)] pt-20 pb-0 sm:pt-28 sm:pb-0">
      <div className="absolute right-0 top-20 -z-0 size-72 translate-x-1/2 rounded-full border border-zinc-200" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-sm lg:mx-0"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-zinc-200" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] bg-zinc-100">
              <Image
                src={aboutMeImage}
                alt="Dr. Amin Abdi Ismail"
                placeholder="blur"
                fill
                sizes="(min-width: 1024px) 36vw, (min-width: 640px) 24rem, calc(100vw - 3rem)"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-4 rounded-2xl border border-zinc-200 bg-[#f8f8f6] px-4 py-3 shadow-lg shadow-zinc-900/5 sm:-right-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                Based in
              </p>
              <p className="mt-1 font-serif text-lg text-zinc-800">
                Borama, Somaliland
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center lg:text-left"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
              The person behind the practice
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight tracking-tight text-zinc-900 sm:text-4xl">
              A dentist shaped by broad clinical experience and patient care.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-600 lg:mx-0">
              I&apos;m Dr. Amin Abdi Ismail, a general dentist and Bachelor of
              Dental Surgery graduate of Amoud University. My training and
              clinical work have given me experience across restorative care,
              endodontics, oral surgery, prosthodontics, and orthodontics. I aim
              to make each treatment clear, considered, and responsive to the
              individual patient.
            </p>

            <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Education
                </p>
                <p className="mt-2 font-serif text-lg text-zinc-800">
                  BDS, Amoud University · 2019-2024
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Clinical experience
                </p>
                <p className="mt-2 font-serif text-lg text-zinc-800">
                  Qardho and Garowe · General dentistry
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row lg:items-center">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition-colors hover:text-emerald-800"
              >
                More about my journey{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/amin-abdi-ismail-cv.pdf"
                download
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
              >
                <Download aria-hidden="true" className="size-4" /> Download CV
              </Link>
              <div className="flex items-center gap-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit Dr. Amin's ${label} profile`}
                    className="flex size-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-900 hover:text-white"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="relative left-1/2 mt-24 w-screen -translate-x-1/2 overflow-hidden bg-[radial-gradient(ellipse_at_12%_18%,rgba(5,150,105,0.2),transparent_34rem),radial-gradient(ellipse_at_88%_82%,rgba(16,185,129,0.13),transparent_32rem),linear-gradient(135deg,#09090b_0%,#07130f_52%,#09090b_100%)] py-16 text-white sm:mt-32 sm:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 80 100" className="absolute left-[7%] top-12 w-16 rotate-[-18deg] fill-none stroke-white opacity-[0.07] sm:w-24">
            <path d="M20 8c9 0 12 5 20 5s11-5 20-5c13 0 19 10 19 25 0 19-11 34-15 52-2 8-5 12-10 12s-7-8-9-17c-1-6-3-9-5-9s-4 3-5 9c-2 9-4 17-9 17s-8-4-10-12C12 67 1 52 1 33 1 18 7 8 20 8Z" strokeWidth="1.5" />
          </svg>
          <svg viewBox="0 0 80 100" className="absolute right-[12%] top-8 w-20 rotate-[14deg] fill-none stroke-emerald-200 opacity-[0.08] sm:top-14 sm:w-28">
            <path d="M20 8c9 0 12 5 20 5s11-5 20-5c13 0 19 10 19 25 0 19-11 34-15 52-2 8-5 12-10 12s-7-8-9-17c-1-6-3-9-5-9s-4 3-5 9c-2 9-4 17-9 17s-8-4-10-12C12 67 1 52 1 33 1 18 7 8 20 8Z" strokeWidth="1.5" />
          </svg>
          <svg viewBox="0 0 80 100" className="absolute bottom-8 left-[45%] w-14 rotate-[22deg] fill-none stroke-white opacity-[0.06] sm:w-20">
            <path d="M20 8c9 0 12 5 20 5s11-5 20-5c13 0 19 10 19 25 0 19-11 34-15 52-2 8-5 12-10 12s-7-8-9-17c-1-6-3-9-5-9s-4 3-5 9c-2 9-4 17-9 17s-8-4-10-12C12 67 1 52 1 33 1 18 7 8 20 8Z" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Selected clinical work
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-white sm:text-4xl">
              Learning through every case.
            </h2>
          </div>
          <MyWork />
        </div>
      </section>
    </section>
  );
}
