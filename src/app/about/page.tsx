"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  GraduationCap,
  MapPin,
  Stethoscope,
} from "lucide-react";
import { motion } from "framer-motion";
import graduationImage from "@/assets/gradution.jpeg";

const education = [
  {
    period: "Dental education",
    title: "Amoud University",
    description:
      "Bachelor of Dental Surgery, with training across operative dentistry, orthodontics, oral surgery, endodontics, prosthodontics, and paediatric dentistry.",
  },
  {
    period: "Foundation",
    title: "Al-Aqsa Secondary School",
    description:
      "Completed the Somaliland Certificate of Secondary Education with a mean grade of B.",
  },
];

const experience = [
  {
    place: "Borama",
    items: [
      "Assisted with patient examinations, diagnosis, and treatment planning at Amoud Dental Lab in Borama, Awdal.",
      "Built practical experience in dental hygiene, patient education, and preventive care.",
    ],
  },
  {
    place: "Qardho",
    items: [
      "Worked for six months as a general dentist in a private clinic.",
      "Managed restorative treatment.",
      "Managed periodontal treatment.",
      "Managed endodontic treatment.",
      "Performed oral surgery.",
      "Provided minor orthodontic treatment.",
    ],
  },
  {
    place: "Garowe",
    items: [
      "Oral surgery — tooth extractions",
      "Restorative dentistry — direct and indirect restorations",
      "Prosthodontics — fixed (crowns and bridges) and removable prostheses",
      "Endodontics — root canal treatments and re-treatments",
      "Orthodontics — treatment of a variety of cases",
    ],
  },
];
const skills = [
  "Strong communication and interpersonal skills",
  "Understanding of patient management and treatment planning.",
  "Knowledgeable in operative and Endodontics.",
  "Strong and foundational knowledge in orthodontics",
  "Efficient in crowns and bridges.",
];

export default function About() {
  return (
    <main className="overflow-hidden bg-white pt-28 sm:pt-36">
      <section className="relative pb-20 sm:pb-28">
        <div className="absolute -right-36 top-8 size-96 rounded-full border border-zinc-200" />
        <div className="absolute -left-24 bottom-0 size-64 rounded-full bg-emerald-50" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
              General Dentist · Borama, Somaliland
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
              Dr. Amin Abdi Ismail
            </h1>
            <p className="mt-3 text-sm font-medium tracking-wide text-zinc-500">
              Bachelor of Dental Surgery · Amoud University, 2019–2024
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              I&apos;m a general dentist trained at Amoud University, with
              clinical experience in Borama, Qardho, and Garowe. My work spans
              restorative dentistry, endodontics, prosthodontics, oral surgery,
              and orthodontics.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600">
              I focus on clear communication, thoughtful treatment planning, and
              helping patients feel informed and comfortable throughout their
              care.
            </p>

            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <GraduationCap
                  aria-hidden="true"
                  className="size-4 text-emerald-800"
                />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Education
                </p>
                <p className="mt-1 font-serif text-lg text-zinc-800">
                  BDS, Amoud University
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-900/10 bg-gradient-to-br from-emerald-50 to-zinc-50 p-4">
                <div className="flex items-center gap-2">
                  <Stethoscope
                    aria-hidden="true"
                    className="size-4 text-emerald-800"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    Clinical practice
                  </p>
                </div>
                <p className="mt-2 font-serif text-lg text-zinc-800">
                  Experience across four cities
                </p>
                <ul
                  aria-label="Clinical practice locations"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {["Borama", "Qardho", "Garowe", "Galkayo"].map((city) => (
                    <li
                      key={city}
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-900/10 bg-white/80 px-3 py-1.5 text-sm font-medium text-zinc-700"
                    >
                      <MapPin
                        aria-hidden="true"
                        className="size-2.5 text-emerald-800"
                      />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:mr-0"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-zinc-200" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] bg-zinc-100">
              <Image
                src={graduationImage}
                alt="Dr. Amin Abdi Ismail at his graduation"
                placeholder="blur"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, calc(100vw - 3rem)"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-zinc-200 bg-[#f8f8f6] px-4 py-3 shadow-lg shadow-zinc-900/5 sm:-left-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                General dentist · BDS
              </p>
              <p className="mt-1 font-serif text-lg text-zinc-800">
                Amoud University
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-[#f8f8f6] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
              My journey so far
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
              Learning with purpose, practising with care.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {education.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7"
              >
                <GraduationCap
                  aria-hidden="true"
                  className="size-5 text-emerald-800"
                />
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  {item.period}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-600">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-5 rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Clinical experience
                </p>
                <h3 className="mt-2 font-serif text-2xl text-zinc-900 sm:text-3xl">
                  A hands-on foundation in general dentistry.
                </h3>
              </div>
              <span className="inline-flex w-fit rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-600">
                Borama, Qardho &amp; Garowe
              </span>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {experience.map((entry) => (
                <section
                  key={entry.place}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6"
                >
                  <h4 className="font-serif text-xl text-zinc-900">
                    {entry.place}
                  </h4>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-600">
                    {entry.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-emerald-700"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </motion.article>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-[#f8f8f6] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto max-w-5xl rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
                My skills
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
                Skills and strengths that define my practice.
              </h2>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex min-h-16 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-center text-sm font-medium leading-6 text-zinc-700 shadow-sm shadow-zinc-900/5"
                >
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-7 rounded-[1.75rem] border border-zinc-200 bg-accent p-7 text-zinc-200 sm:p-10 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold text-emerald-800 uppercase tracking-[0.18em]">
                Curriculum vitae
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-zinc-900 sm:text-4xl">
                Explore my full professional background.
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-zinc-700">
                Download my CV for a closer look at my education, clinical
                experience, and skills.
              </p>
            </div>
            <Link
              href="/amin-abdi-ismail-cv.pdf"
              download
              target="_blank"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-zinc-200 transition-all hover:-translate-y-0.5 hover:bg-emerald-900 hover:text-white"
            >
              <Download aria-hidden="true" className="size-4" />
              Download CV
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
