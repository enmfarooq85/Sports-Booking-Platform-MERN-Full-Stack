import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, User } from "lucide-react";
import { useFormik } from "formik";
import { toast } from "sonner";

import { useSignup } from "@/api/mutations/auth";

import type { SignupFormTypes } from "@/types/auth";
import { signupYupSchema } from "@/validations/auth";
import { handleAxiosError } from "@/api/axios/axios-error";

import Input from "@/components/input";
import { ButtonComp } from "@/components/button";
import Select from "@/components/select";
import { signupRoles } from "@/constants/constants";

export default function SignupForm() {
  const signupMutation = useSignup();
  const navigate = useNavigate();

  const {
    values,
    errors,
    touched,
    setFieldValue,
    handleBlur,
    handleChange,
    handleSubmit,
    resetForm,
  } = useFormik<SignupFormTypes>({
    initialValues: {
      name: "",
      email: "",
      role: "user",
      password: "",
      cpassword: "",
    },

    validationSchema: signupYupSchema,

    onSubmit: (values) => {
      signupMutation.mutate(
        {
          name: values.name,
          email: values.email,
          role: values.role,
          password: values.password,
        },
        {
          onSuccess: (data) => {
            toast.success(data.message || "Account created successfully.");
            resetForm();
            navigate("/login");
          },

          onError: (error) => {
            handleAxiosError(error);
            toast.error("Account creation failed.");
          },
        }
      );
    },
  });

  return (
    <div className="w-full max-w-md">
      <div>
        <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-black/35 uppercase">
          Create your account
        </p>
        <h1 className="text-4xl leading-[0.9] font-black tracking-[-0.04em] text-[#111] uppercase sm:text-5xl">
          Join the
          <br />
          <span className="text-black/25">game.</span>
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-6 text-black/50">
          Create your account and start discovering, booking, and playing at the
          best sports venues.
        </p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-5">
        <Input
          id="name"
          name="name"
          label="Full Name"
          type="text"
          placeholder="John Miller"
          icon={<User size={18} />}
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.name}
          touched={touched.name}
          autoComplete="name"
          aria-invalid={Boolean(touched.name && errors.name)}
        />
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

        <Select
          id="category"
          label="Role"
          placeholder="Select role"
          value={values.role}
          options={signupRoles}
          onChange={(value) => setFieldValue("role", value)}
          touched={touched.role}
          error={errors.role}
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
          autoComplete="new-password"
          aria-invalid={Boolean(touched.password && errors.password)}
        />
        <Input
          id="cpassword"
          name="cpassword"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          icon={<Lock size={18} />}
          value={values.cpassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.cpassword}
          touched={touched.cpassword}
          autoComplete="new-password"
          aria-invalid={Boolean(touched.cpassword && errors.cpassword)}
        />
        <div className="max-w-xs">
          <ButtonComp
            disabled={signupMutation.isPending}
            type="submit"
            className="cursor-pointer bg-black text-white"
            iconClassName="bg-lime1 text-black"
          >
            {signupMutation.isPending
              ? "Creating Account..."
              : "Create Account"}
          </ButtonComp>
        </div>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-black/45">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-black underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
