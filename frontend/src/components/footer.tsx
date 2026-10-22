import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandReddit,
  IconBrandX,
} from "@tabler/icons-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto flex min-h-[10vh] max-w-375 flex-col items-center justify-center px-5 py-12 sm:px-8 lg:px-12">
        {/* Website Name */}
        <h1 className="text-center text-[clamp(4rem,15vw,12rem)] leading-none font-black tracking-[-0.08em] uppercase">
          <span className="text-lime1/70">PLAYBOOK</span>
        </h1>

        {/* Social Icons */}
        <div className="mt-4 flex items-center justify-center gap-6">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white/40 transition-colors hover:text-white"
          >
            <IconBrandLinkedin className="size-6 sm:size-7" stroke={2} />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-white/40 transition-colors hover:text-white"
          >
            <IconBrandGithub className="size-6 sm:size-7" stroke={2} />
          </a>

          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="text-white/40 transition-colors hover:text-white"
          >
            <IconBrandX className="size-6 sm:size-7" stroke={2} />
          </a>

          <a
            href="https://www.reddit.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reddit"
            className="text-white/40 transition-colors hover:text-white"
          >
            <IconBrandReddit className="size-6 sm:size-7" stroke={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}