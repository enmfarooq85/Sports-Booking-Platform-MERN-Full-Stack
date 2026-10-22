import { useFormik } from "formik";
import { Check, Loader2, ShieldCheck, UserRound, Shield } from "lucide-react";
import { toast } from "sonner";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import Input from "@/components/input";

import { handleAxiosError } from "@/api/axios/axios-error";

// Change these imports according to your actual files
import type { User } from "@/types/admin/user";
import { useUpdateAdminUser } from "@/api/mutations/admin/user";
import { updateAdminUserYupSchema } from "@/validations/admin/user";

export default function EditUserDrawer({
  user,
  open,
  setOpen,
}: {
  user: User | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const updateUserMutation = useUpdateAdminUser();

  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleChange,
    handleBlur,
    setFieldValue,
    resetForm,
  } = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: user?.name || "",
      email: user?.email || "",
      role: user?.role || "user",
      hasAccess: user?.hasAccess ?? true,
      isVerified: user?.isVerified ?? false,
    },
    validationSchema: updateAdminUserYupSchema,

    onSubmit: (values) => {
      if (!user) return;

      updateUserMutation.mutate(
        {
          userId: user._id,

          data: {
            name: values.name,
            email: values.email,
            hasAccess: values.hasAccess,
            isVerified: values.isVerified,
          },
        },
        {
          onSuccess: (data) => {
            toast.success(data.message || "User updated successfully.");

            resetForm();
            setOpen(false);
          },

          onError: (error) => {
            handleAxiosError(error);
          },
        }
      );
    },
  });

  if (!user) return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {/* HEADER */}
        <SheetHeader className="shrink-0 border-b border-black/10 px-6 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[#f3f1e9]">
              <UserRound className="h-4 w-4" />
            </div>

            <div>
              <SheetTitle className="text-lg font-bold tracking-tight text-black">
                Edit User
              </SheetTitle>

              <SheetDescription className="mt-1 text-xs text-black/40">
                Update user information, role and account access.
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          {/* CONTENT */}
          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">
            <div className="space-y-7">
              {/* BASIC INFORMATION */}
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-bold text-black">
                    Basic information
                  </h3>

                  <p className="mt-1 text-xs text-black/40">
                    Update the user's basic account information.
                  </p>
                </div>

                {/* NAME */}
                <Input
                  id="name"
                  name="name"
                  label="Full name"
                  placeholder="Muhammad Farooq"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.name}
                  touched={touched.name}
                />

                {/* EMAIL */}
                <Input
                  id="email"
                  name="email"
                  label="Email address"
                  type="email"
                  placeholder="user@example.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  touched={touched.email}
                />
              </div>
              {/* ACCESS */}
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-bold text-black">
                    Account settings
                  </h3>

                  <p className="mt-1 text-xs text-black/40">
                    Control whether the user can access the platform.
                  </p>
                </div>

                {/* HAS ACCESS */}
                <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c8f451]">
                      <Shield className="h-4 w-4 text-black" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-black">
                        Platform access
                      </p>

                      <p className="mt-1 text-xs leading-5 text-black/40">
                        Allow this user to access their account.
                      </p>
                    </div>
                  </div>

                  <Checkbox
                    checked={values.hasAccess}
                    onCheckedChange={(checked) =>
                      setFieldValue("hasAccess", Boolean(checked))
                    }
                    className="data-[state=checked]:text-cream border-black/20 data-[state=checked]:border-black data-[state=checked]:bg-black"
                  />
                </div>

                {/* VERIFIED */}
                <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#c8f451]">
                      <ShieldCheck className="h-4 w-4 text-black" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-black">
                        Email verified
                      </p>

                      <p className="mt-1 text-xs leading-5 text-black/40">
                        Mark this user's email address as verified.
                      </p>
                    </div>
                  </div>

                  <Checkbox
                    checked={values.isVerified}
                    onCheckedChange={(checked) =>
                      setFieldValue("isVerified", Boolean(checked))
                    }
                    className="data-[state=checked]:text-cream border-black/20 data-[state=checked]:border-black data-[state=checked]:bg-black"
                  />
                </div>
              </div>

              {/* USER ID */}
              <div className="rounded-xl border border-black/10 bg-white p-4">
                <p className="text-xs font-medium text-black/40">User ID</p>

                <p className="mt-2 font-mono text-xs break-all text-black/60">
                  {user._id}
                </p>
              </div>

              {/* CREATED / UPDATED */}
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoCard label="Created" value={formatDate(user.createdAt)} />

                <InfoCard
                  label="Last updated"
                  value={formatDate(user.updatedAt)}
                />
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="bg-cream shrink-0 border-t border-black/10 px-6 py-4 sm:px-7">
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={updateUserMutation.isPending}
                onClick={() => setOpen(false)}
                className="h-11 rounded-xl border-black/10 bg-transparent px-5 font-semibold text-black shadow-none hover:bg-black/5"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={updateUserMutation.isPending}
                className="h-11 rounded-xl bg-black px-6 font-semibold text-[#f3f1e9] shadow-none hover:bg-black/85"
              >
                {updateUserMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Update User
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

/* ---------------- HELPERS ---------------- */

function formatDate(date?: string | Date) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-4">
      <p className="text-xs text-black/40">{label}</p>

      <p className="mt-2 text-sm font-medium text-black/70">{value}</p>
    </div>
  );
}
