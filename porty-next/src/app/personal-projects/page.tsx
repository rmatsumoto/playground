import React from "react";
import Link from "next/link";

const projects = [
  {
    name: "NHL API Reference",
    description:
      "An unofficial reference for the public NHL Web and Stats APIs, including NHL Edge puck and player tracking data.",
    href: "https://nhl-api-doc.vercel.app/",
  },
];

const PersonalProjects = () => {
  return (
    <section className="mx-auto w-full max-w-[72rem] px-6 pt-20 pb-16 md:px-10 md:pt-10 md:pb-24">
      <header>
        <h1>Personal Projects</h1>
        <h3>These are my ongoing personal projects, which double as fun coding experiments and a hobby.</h3>
      </header>

      <ul className="mt-16 grid gap-px p-px sm:grid-cols-2">
        {projects.map(({ name, description, href }, i) => (
          <li
            key={name}
            className="bg-background outline outline-rule transition-colors hover:bg-surface"
          >
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col gap-3 p-8"
            >
              <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-2xl leading-[1.1] tracking-heading">{name}</h3>
              <p className="text-sm leading-relaxed text-foreground/65">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
};

export default PersonalProjects