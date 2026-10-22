import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import { useFormik } from "formik";
import { toast } from "sonner";

import { useSignin } from "@/api/mutations/auth";

import type { SigninFormTypes } from "@/types/auth";
import { signinYupSchema } from "@/validations/auth";
import { handleAxiosError } from "@/api/axios/axios-error";

import Input from "@/components/input";
import { ButtonComp } from "@/components/button";

export default function LoginForm() {
  const signinMutation = useSignin();
  const navigate = useNavigate();

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    resetForm,
  } = useFormik<SigninFormTypes>({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: signinYupSchema,

    onSubmit: (values) => {
      signinMutation.mutate(
        {
          email: values.email,
          password: values.password,
        },
        {
          onSuccess: (data) => {
            toast.success(data.message || "Signed in successfully.");
            resetForm();
            if (data?.data?.role === "admin") {
              navigate("/admin/dashboard");
            } else if (data?.data?.role === "vendor") {
              navigate("/vendor/dashboard");
            } else if (data?.data?.role == "user") {
              navigate("/user/dashboard");
            }
          },

          onError: (error) => {
            handleAxiosError(error);
            toast.error("Sign in failed. Check your email and password.");
          },
        }
      );
    },
  });

  return (
    <div className="w-full max-w-md">
      <div>
        <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-black/35 uppercase">
          Welcome back
        </p>

        <h1 className="text-4xl leading-[0.9] font-black tracking-[-0.04em] text-[#111] uppercase sm:text-5xl">
          Get back
          <br />
          <span className="text-black/25">in the game.</span>
        </h1>

        <p className="mt-5 max-w-sm text-sm leading-6 text-black/50">
          Sign in to manage your bookings and get back to playing.
        </p>
      </div>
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
        <Input
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={<Lock size={18} />}
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          touched={touched.password}
          autoComplete="current-password"
          aria-invalid={Boolean(touched.password && errors.password)}
        />
        <div className="max-w-xs">
          <ButtonComp
            type="submit"
            disabled={signinMutation.isPending}
            className="cursor-pointer bg-black text-white"
            iconClassName="bg-lime1 text-black"
          >
            Login
          </ButtonComp>
        </div>
      </form>
      <div className="mt-2 text-center">
        <p className="text-sm text-black/45">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-black underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
          >
            Create one
          </Link>
        </p>
        <div>
          <Link
            to="/forgot-password"
            className="text-xs font-semibold text-black/50 transition-colors hover:text-black"
          >
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}
