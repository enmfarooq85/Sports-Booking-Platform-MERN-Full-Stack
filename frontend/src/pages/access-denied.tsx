import { ArrowLeft, ArrowRight, Mail, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

export default function AccessDeniedPage() {
  return (
    <main className="bg-cream min-h-screen text-black">
      <div className="mx-auto flex min-h-screen max-w-[1500px] items-center px-6 py-16 sm:px-10 lg:px-16">
        <div className="w-full">
          {/* Small label */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black px-3 py-2 text-xs font-bold tracking-[0.15em] text-[#f3f0e6] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#c8f451]" />
              Access restricted
            </span>
          </div>

          {/* Main heading */}
          <div>
            <h1 className="text-[clamp(5rem,15vw,14rem)] leading-[0.72] font-black tracking-[-0.1em] uppercase">
              <span className="text-[#c8f451]">403</span>
            </h1>
          </div>

          {/* Content */}
          <div className="mt-16 grid gap-10 border-t border-black/10 pt-8 lg:grid-cols-[1fr_0.6fr] lg:gap-20">
            <div>
              <h2 className="max-w-3xl text-[clamp(2.25rem,5vw,5rem)] leading-[0.9] font-black tracking-[-0.055em] uppercase">
                Your account
                <br />
                <span className="text-black/30">needs access.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-6 text-black/55 sm:text-base">
                Your account has been created, but dashboard access has not
                been enabled yet. Please contact our support team to open your
                account.
              </p>
            </div>

            {/* Side content */}
            <div className="flex flex-col justify-end lg:border-l lg:border-black/10 lg:pl-10">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#c8f451]">
                <ShieldAlert size={20} className="text-black" />
              </div>

              <p className="text-xs font-bold tracking-[0.2em] text-black/35 uppercase">
                Account activation
              </p>

              <p className="mt-4 max-w-sm text-sm leading-6 text-black/50">
                Contact us at the email below and our team will review and
                activate your account.
              </p>

              <a
                href="mailto:support@yourdomain.com"
                className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold underline decoration-black/20 underline-offset-4 transition hover:decoration-black"
              >
                <Mail size={15} />
                support@yourdomain.com
              </a>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:support@yourdomain.com"
              className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-black px-5 text-sm font-bold text-[#f3f0e6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/90"
            >
              Contact support

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8f451] text-black">
                <ArrowRight size={13} />
              </span>
            </a>

            <Link
              to="/"
              className="group inline-flex h-12 items-center justify-center gap-3 rounded-full border border-black/15 px-5 text-sm font-bold text-black transition-colors hover:border-black/30 hover:bg-black/[0.04]"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              Back to website
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}