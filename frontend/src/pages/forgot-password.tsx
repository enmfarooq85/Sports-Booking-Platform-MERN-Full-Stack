import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useFormik } from "formik";
import { ArrowLeft, Mail } from "lucide-react";

import { forgotPasswordYupSchema } from "@/validations/auth";
import type { ForgotPasswordFormTypes } from "@/types/auth";
import { handleAxiosError } from "@/api/axios/axios-error";
import { useForgotPassword } from "@/api/mutations/auth";

import Input from "@/components/input";
import { ButtonComp } from "@/components/button";

export default function ForgotPasswordPage() {
  const forgotPasswordMutation = useForgotPassword();

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    isSubmitting,
  } = useFormik<ForgotPasswordFormTypes>({
    initialValues: {
      email: "",
    },

    validationSchema: forgotPasswordYupSchema,

    onSubmit: (values) => {
      forgotPasswordMutation.mutate(values, {
        onSuccess: (data) => {
          toast.success(
            data.message ||
              "If an account with this email exists, a password reset link has been sent."
          );

          resetForm();
        },

        onError: (error) => {
          handleAxiosError(error);
          toast.error("Couldn't send reset link. Please try again.");
        },
      });
    },
  });

  const isLoading = isSubmitting || forgotPasswordMutation.isPending;

  return (
    <section className="min-h-screen bg-[#f3f1e9] px-5 py-16 text-[#111] sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-[1500px] items-center justify-center">
        {/* =====================================================
            CONTENT COLUMN
        ===================================================== */}

        <div className="w-full max-w-md">
          {/* =====================================================
              HEADER
          ===================================================== */}

          <div className="text-center">
            <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-black/35 uppercase">
              Account recovery
            </p>

            <h1 className="text-4xl leading-[0.9] font-black tracking-[-0.04em] text-[#111] uppercase sm:text-5xl">
              Reset your
              <br />
              <span className="text-black/25">password.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-black/50">
              Enter the email associated with your account and we'll send you a
              secure link to reset your password.
            </p>
          </div>

          {/* =====================================================
              FORM
          ===================================================== */}

          <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-5">
            <Input
              id="email"
              name="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              icon={<Mail size={18} />}
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
              autoComplete="email"
              aria-invalid={Boolean(touched.email && errors.email)}
            />

            {/* Submit */}

            <ButtonComp
              type="submit"
              iconClassName="bg-lime1 text-black"
              disabled={isLoading}
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </ButtonComp>
          </form>

          {/* =====================================================
              BACK TO LOGIN
          ===================================================== */}

          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black/50 transition-colors hover:text-black"
            >
              <ArrowLeft size={14} />
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
