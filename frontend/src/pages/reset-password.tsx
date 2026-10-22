import { Link, useParams } from "react-router-dom";
import { useFormik } from "formik";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Lock,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { handleAxiosError } from "@/api/axios/axios-error";
import { useResetPassword } from "@/api/mutations/auth";
import { useVerifyEmail } from "@/api/queries/auth";

import { resetPasswordYupSchema } from "@/validations/auth";
import type { ResetPasswordFormTypes } from "@/types/auth";

import Input from "@/components/input";
import { ButtonComp, ButtonLinkComp } from "@/components/button";

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>();

  const resetPasswordMutation = useResetPassword();
  const verifyResetTokenQuery = useVerifyEmail(token ?? "");

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useFormik<ResetPasswordFormTypes>({
      initialValues: {
        newPassword: "",
        cPassword: "",
      },

      validationSchema: resetPasswordYupSchema,

      onSubmit: (values) => {
        if (!token) return;

        resetPasswordMutation.mutate(
          {
            token,
            newPassword: values.newPassword,
          },
          {
            onSuccess: (data) => {
              toast.success(data?.message || "Password reset successfully.");
            },

            onError: (error) => {
              handleAxiosError(error);
            },
          }
        );
      },
    });

  if (!token) {
    return (
      <AuthState
        eyebrow="Password recovery"
        title={
          <>
            Invalid reset
            <br />
            <span className="text-black/25">link.</span>
          </>
        }
        description="This password reset link is missing a valid token. Please request a new reset link."
        icon={<Lock size={22} />}
        action={
          <Button className="h-13 w-full rounded-full bg-black text-sm font-semibold text-white shadow-none hover:bg-black/85">
            <Link to="/forgot-password">
              Request New Link
              <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </Button>
        }
      />
    );
  }

  if (verifyResetTokenQuery.isLoading) {
    return (
      <AuthState
        eyebrow="Password recovery"
        title={
          <>
            Checking your
            <br />
            <span className="text-black/25">reset link.</span>
          </>
        }
        description="We're checking your password reset link. This will only take a moment."
        icon={<Loader2 size={22} className="animate-spin" />}
      />
    );
  }

  if (verifyResetTokenQuery.isError) {
    return (
      <AuthState
        eyebrow="Password recovery"
        title={
          <>
            Reset link
            <br />
            <span className="text-black/25">expired.</span>
          </>
        }
        description="This password reset link is no longer valid. Please request a new reset link to continue."
        icon={<Lock size={22} />}
        action={
          <ButtonLinkComp
            to={"/forgot-password"}
            className="bg-black text-white"
            iconClassName="bg-lime1 text-black"
          >
            Request New Link
          </ButtonLinkComp>
        }
      />
    );
  }

  if (resetPasswordMutation.isSuccess) {
    return (
      <AuthState
        eyebrow="Password updated"
        title={
          <>
            You're back
            <br />
            <span className="text-black/25">in the game.</span>
          </>
        }
        description="Your password has been updated successfully. You can now sign in with your new password."
        icon={<CheckCircle2 size={22} />}
        action={
          <ButtonLinkComp
            to={"/signin"}
            className="bg-black text-white"
            iconClassName="bg-lime1 text-black"
          >
            Continue to Signin
          </ButtonLinkComp>
        }
      />
    );
  }

  return (
    <section className="min-h-screen bg-[#f3f1e9] px-5 py-16 text-[#111] sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-375 items-center justify-center">
        <div className="w-full max-w-md">
          <div>
            <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-black/35 uppercase">
              Password recovery
            </p>

            <h1 className="text-4xl leading-[0.9] font-black tracking-[-0.04em] text-[#111] uppercase sm:text-5xl">
              Create a new
              <br />
              <span className="text-black/25">password.</span>
            </h1>

            <p className="mt-5 max-w-sm text-sm leading-6 text-black/50">
              Choose a strong password for your account. You'll use it the next
              time you sign in.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-5">
            <Input
              id="newPassword"
              name="newPassword"
              label="New Password"
              type="password"
              placeholder="Enter your new password"
              icon={<Lock size={18} />}
              value={values.newPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.newPassword}
              touched={touched.newPassword}
              autoComplete="new-password"
              aria-invalid={Boolean(touched.newPassword && errors.newPassword)}
            />

            <Input
              id="cPassword"
              name="cPassword"
              label="Confirm Password"
              type="password"
              placeholder="Confirm your new password"
              icon={<Lock size={18} />}
              value={values.cPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.cPassword}
              touched={touched.cPassword}
              autoComplete="new-password"
              aria-invalid={Boolean(touched.cPassword && errors.cPassword)}
            />

            {/* Submit */}

            <ButtonComp
              type="submit"
              disabled={resetPasswordMutation.isPending}
              iconClassName="bg-lime1 text-black"
            >
              {resetPasswordMutation.isPending
                ? "Resetting..."
                : "Reset Password"}
            </ButtonComp>
          </form>

          {/* Back */}

          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black/50 transition-colors hover:text-black"
            >
              <ArrowLeft size={14} />
              Back to Sign In
            </Link>
          </div>

          {/* Bottom detail */}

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
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-375 items-center justify-center">
        <div className="w-full max-w-md text-center">
          {/* Icon */}

          <div className="mb-7 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
              {icon}
            </span>
          </div>

          {/* Eyebrow */}

          <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-black/35 uppercase">
            {eyebrow}
          </p>

          {/* Heading */}

          <h1 className="text-4xl leading-[0.9] font-black tracking-[-0.04em] text-[#111] uppercase sm:text-5xl">
            {title}
          </h1>

          {/* Description */}

          <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-black/50">
            {description}
          </p>

          {/* Action */}

          {action && <div className="mt-9">{action}</div>}

          {/* Back */}

          <div className="mt-8">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black/50 transition-colors hover:text-black"
            >
              <ArrowLeft size={14} />
              Back to Sign In
            </Link>
          </div>

          {/* Bottom detail */}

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
