import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MailCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { useVerifyEmail } from "@/api/queries/auth";

export default function VerifyEmailPage() {
  const { token } = useParams<{ token: string }>();

  const verifyEmailQuery = useVerifyEmail(token ?? "");

  if (!token) {
    return (
      <AuthState
        eyebrow="Email verification"
        title={
          <>
            Invalid <br />{" "}
            <span className="text-black/25">verification link.</span>
          </>
        }
        description="This email verification link is missing a valid token. Please request a new verification email."
        icon={<MailCheck size={22} />}
        action={
          <Button className="h-13 w-full rounded-full bg-black text-sm font-semibold text-white shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/85">
            {" "}
            <Link
              to="/login"
              className="flex w-full items-center justify-center"
            >
              Back to Sign In{" "}
              <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                {" "}
                <ArrowUpRight size={14} />{" "}
              </span>{" "}
            </Link>{" "}
          </Button>
        }
      />
    );
  }

  if (verifyEmailQuery.isLoading) {
    return (
      <AuthState
        eyebrow="Email verification"
        title={
          <>
            Verifying your <br /> <span className="text-black/25">email.</span>
          </>
        }
        description="We're verifying your email address. This will only take a moment."
        icon={<Loader2 size={22} className="animate-spin" />}
      />
    );
  }

  if (verifyEmailQuery.isError) {
    return (
      <AuthState
        eyebrow="Email verification"
        title={
          <>
            Verification <br /> <span className="text-black/25">failed.</span>
          </>
        }
        description="This verification link is invalid or has expired. Please request a new verification email to continue."
        icon={<MailCheck size={22} />}
        action={
          <Button className="h-13 w-full rounded-full bg-black text-sm font-semibold text-white shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/85">
            {" "}
            <Link
              to="/login"
              className="flex w-full items-center justify-center"
            >
              Continue to Sign In{" "}
              <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                {" "}
                <ArrowUpRight size={14} />{" "}
              </span>{" "}
            </Link>{" "}
          </Button>
        }
      />
    );
  }

  /* ---------------- SUCCESS ---------------- */

  return (
    <AuthState
      eyebrow="Email verified"
      title={
        <>
          You're <br /> <span className="text-black/25">verified.</span>
        </>
      }
      description="Your email address has been verified successfully. Your account is now ready to use."
      icon={<CheckCircle2 size={22} />}
      action={
        <Button className="h-13 w-full rounded-full bg-black text-sm font-semibold text-white shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/85">
          {" "}
          <Link to="/login" className="flex w-full items-center justify-center">
            Continue to Sign In{" "}
            <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
              {" "}
              <ArrowUpRight size={14} />{" "}
            </span>{" "}
          </Link>{" "}
        </Button>
      }
    />
  );
}

/* =========================================================
AUTH STATE
========================================================= */

function AuthState({
  eyebrow,
  title,
  description,
  icon,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  icon: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-[#f3f1e9] px-5 py-16 text-[#111] sm:px-8 lg:px-12">
      {" "}
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-375 items-center justify-center">
        {" "}
        <div className="w-full max-w-md text-center">
          ```
          {/* ICON */}
          <div className="mb-7 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
              {icon}
            </span>
          </div>
          {/* EYEBROW */}
          <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-black/35 uppercase">
            {eyebrow}
          </p>
          {/* HEADING */}
          <h1 className="text-4xl leading-[0.9] font-black tracking-[-0.04em] text-[#111] uppercase sm:text-5xl">
            {title}
          </h1>
          {/* DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-black/50">
            {description}
          </p>
          {/* ACTION */}
          {action && <div className="mt-9">{action}</div>}
          {/* BACK */}
          <div className="mt-8">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black/50 transition-colors hover:text-black"
            >
              <ArrowLeft size={14} />
              Back to Sign In
            </Link>
          </div>
          {/* BOTTOM DETAIL */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="h-1 w-1 rounded-full bg-black/25" />

            <span className="text-[9px] font-semibold tracking-[0.2em] text-black/25 uppercase">
              Secure · Simple · Fast
            </span>

            <span className="h-1 w-1 rounded-full bg-black/25" />
          </div>
        </div>
      </div>
    </section>
  );
}
