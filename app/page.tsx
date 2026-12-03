import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileText,
  Globe,
  Mail,
  type LucideIcon,
} from "lucide-react";
import TypingTagline from "./components/TypingTagline";
import { GitHubIcon, LinkedInIcon } from "./components/BrandIcons";

type IconComponent =
  | LucideIcon
  | React.ComponentType<React.SVGProps<SVGSVGElement>>;

type LinkItem = {
  label: string;
  href: string;
  icon: IconComponent;
  description: string;
};

const links: LinkItem[] = [
  {
    label: "Mail",
    href: "mailto:mail@malte-esch.de",
    icon: Mail,
    description: "Get in touch",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/malte-esch/",
    icon: LinkedInIcon,
    description: "Connect",
  },
  {
    label: "GitHub",
    href: "https://github.com/malte-esch",
    icon: GitHubIcon,
    description: "Projects",
  },
  {
    label: "CV",
    href: "/cv",
    icon: FileText,
    description: "Résumé",
  },
];

const projects: LinkItem[] = [
  {
    label: "Zentime",
    href: "https://github.com/malte-esch/zentime",
    icon: Clock,
    description: "Flutter time tracker",
  },
  {
    label: "birgit-esch.de",
    href: "https://birgit-esch.de",
    icon: Globe,
    description: "Personal website",
  },
];

function LinkRow({ label, href, icon: Icon, description }: LinkItem) {
  const isInternal = href.startsWith("/");
  const isExternalWeb = href.startsWith("http");

  const className =
    "group flex items-center justify-between w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 transition-colors duration-150";

  const content = (
    <>
      <div className="flex items-center gap-3">
        <Icon
          className="w-5 h-5 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          {description}
        </span>
        <ArrowRight
          className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={isExternalWeb ? "_blank" : undefined}
      rel={isExternalWeb ? "noopener noreferrer" : undefined}
      className={className}
    >
      {content}
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 py-12">
      <main className="w-full max-w-sm space-y-10">
        {/* Profil */}
        <header className="space-y-4">
          <Image
            src="/avatar.jpg"
            alt="Malte Esch"
            width={72}
            height={72}
            className="rounded-full object-cover ring-2 ring-zinc-200 dark:ring-zinc-800"
            priority
          />
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Malte Esch
            </h1>
            <TypingTagline text="Dual Study Student @ SAP" />
          </div>
        </header>

        {/* Contact & Profiles */}
        <nav aria-label="Contact and profiles">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.label}>
                <LinkRow {...link} />
              </li>
            ))}
          </ul>
        </nav>

        {/* Projects */}
        <section aria-labelledby="projects-heading" className="space-y-2">
          <h2
            id="projects-heading"
            className="text-xs font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider px-1"
          >
            Projects
          </h2>
          <ul className="space-y-3">
            {projects.map((project) => (
              <li key={project.label}>
                <LinkRow {...project} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="mt-10 text-center">
        <Link
          href="/impressum"
          className="text-xs text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors duration-150"
        >
          Impressum
        </Link>
      </footer>
    </div>
  );
}
