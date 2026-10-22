import { useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  RefreshCw,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Update these imports according to your project
import { useAdminUsers } from "@/api/queries/admin/user";
import type { User } from "@/types/admin/user";
import ViewUserDrawer from "./view-user";
import EditUserDrawer from "./edit-user";

export default function AdminUsersTable() {
  const [viewOpen, setViewOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const ITEMS_PER_PAGE = 10;

  // Inside AdminUsersTable:
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = useAdminUsers(
    page,
    ITEMS_PER_PAGE
  );

  const users: User[] = data?.data ?? [];
  const pagination = data?.pagination;

  const totalUsers = pagination?.totalUsers ?? 0;
  const totalPages = pagination?.totalPages ?? 0;
  const currentPage = pagination?.currentPage ?? page;

  const startItem = totalUsers > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0;

  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalUsers);

  const pages = useMemo(() => {
    if (totalPages <= 0) return [];

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [1, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, currentPage - 1, currentPage, currentPage + 1, totalPages];
  }, [currentPage, totalPages]);

  /* ---------------- Handlers ---------------- */

  const handleViewOpen = (user: User) => {
    setSelectedUser(user);
    setViewOpen(true);
  };

  const handleUpdateOpen = (user: User) => {
    setSelectedUser(user);
    setUpdateOpen(true);
  };

  /* ---------------- Loading ---------------- */

  if (isLoading) {
    return (
      <section className="w-full">
        <div className="mb-6 space-y-2">
          <div className="h-3 w-28 animate-pulse rounded bg-black/10" />

          <div className="h-7 w-36 animate-pulse rounded bg-black/10" />

          <div className="h-4 w-64 animate-pulse rounded bg-black/5" />
        </div>

        <div className="overflow-hidden rounded-2xl bg-white">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex h-[73px] items-center gap-6 border-b border-black/5 px-5"
            >
              <div className="h-10 w-10 animate-pulse rounded-full bg-black/5" />

              <div className="h-4 w-40 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-48 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-20 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* ---------------- Error ---------------- */

  if (isError) {
    return (
      <section className="w-full">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
            User management
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-black">
            Users
          </h2>

          <p className="mt-1.5 text-sm text-black/45">
            Manage platform users and vendors.
          </p>
        </div>

        <div className="rounded-2xl bg-white px-6 py-16 text-center">
          <p className="text-sm font-medium text-red-500">
            Unable to load users.
          </p>

          <p className="mt-1 text-xs text-black/40">
            Please try again in a moment.
          </p>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            className="hover:bg-cream mt-4 gap-2 text-black/50 hover:text-black"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try again
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full">
      {/* HEADER */}
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
          User management
        </p>

        <div className="mt-2 flex items-center gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-black">
            Users
          </h2>

          <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black/55">
            {totalUsers}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-black/45">
          Manage platform users, vendors and account access.
        </p>
      </div>
      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="overflow-x-auto">
          <Table className="min-w-[1250px]">
            {/* HEADER */}

            <TableHeader>
              <TableRow className="border-b border-black/5 bg-white">
                <TableHead className="h-12 pl-5 text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  User
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Email
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Role
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Access
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Verification
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Created
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Updated
                </TableHead>

                <TableHead className="pr-5 text-right text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            {/* BODY */}

            <TableBody>
              {totalUsers > 0 ? (
                users.map((user: User) => (
                  <TableRow
                    key={user._id}
                    className="hover:bg-cream/50 border-b border-black/5 transition-colors"
                  >
                    {/* USER */}

                    <TableCell className="py-4 pl-5">
                      <div className="flex items-center gap-3">
                        <div className="bg-cream flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black/50">
                          <UserRound className="h-5 w-5" strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-[180px] truncate text-sm font-semibold text-black">
                            {user.name || "Unknown User"}
                          </p>

                          <p className="mt-1 max-w-[180px] truncate text-xs text-black/35">
                            {user._id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* EMAIL */}

                    <TableCell>
                      <span className="text-sm text-black/65">
                        {user.email}
                      </span>
                    </TableCell>

                    {/* ROLE */}

                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          user.role === "vendor"
                            ? "bg-[#c8f451] text-black"
                            : "bg-cream text-black/70"
                        }`}
                      >
                        {user.role}
                      </span>
                    </TableCell>

                    {/* ACCESS */}

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full ${
                            user.hasAccess
                              ? "bg-[#c8f451] text-black"
                              : "bg-black/5 text-black/30"
                          }`}
                        >
                          {user.hasAccess ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <X className="h-3.5 w-3.5" />
                          )}
                        </span>

                        <span
                          className={`text-xs font-semibold ${
                            user.hasAccess ? "text-black/70" : "text-black/35"
                          }`}
                        >
                          {user.hasAccess ? "Allowed" : "Restricted"}
                        </span>
                      </div>
                    </TableCell>

                    {/* VERIFIED */}

                    <TableCell>
                      <div className="flex items-center gap-2">
                        {user.isVerified ? (
                          <>
                            <ShieldCheck className="h-4 w-4 text-black" />

                            <span className="text-xs font-semibold text-black/70">
                              Verified
                            </span>
                          </>
                        ) : (
                          <>
                            <X className="h-4 w-4 text-black/25" />

                            <span className="text-xs font-semibold text-black/35">
                              Unverified
                            </span>
                          </>
                        )}
                      </div>
                    </TableCell>

                    {/* CREATED */}

                    <TableCell>
                      <div>
                        <p className="text-sm text-black/70">
                          {new Date(user.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </p>

                        <p className="mt-0.5 text-xs text-black/30">
                          {new Date(user.createdAt).toLocaleTimeString(
                            "en-US",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </p>
                      </div>
                    </TableCell>

                    {/* UPDATED */}

                    <TableCell>
                      <div>
                        <p className="text-sm text-black/70">
                          {new Date(user.updatedAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </p>

                        <p className="mt-0.5 text-xs text-black/30">
                          {new Date(user.updatedAt).toLocaleTimeString(
                            "en-US",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </p>
                      </div>
                    </TableCell>

                    {/* ACTIONS */}

                    <TableCell className="pr-5">
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewOpen(user)}
                          className="bg-cream h-8 rounded-full px-3 text-xs font-semibold text-black/70 hover:bg-black hover:text-white"
                        >
                          <Eye className="mr-1.5 h-3.5 w-3.5" />
                          View
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpdateOpen(user)}
                          className="h-8 rounded-full bg-[#c8f451] px-3 text-xs font-semibold text-black hover:bg-[#b8e743]"
                        >
                          <Pencil className="mr-1.5 h-3.5 w-3.5" />
                          Edit
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-72">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="bg-cream flex h-12 w-12 items-center justify-center rounded-xl text-black/25">
                        <UserRound className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-black">
                        No users found
                      </h3>

                      <p className="mt-1 max-w-xs text-xs leading-5 text-black/40">
                        There are currently no users or vendors to display.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      {/* PAGINATION */}
      {totalUsers > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-black/40">
            Showing{" "}
            <span className="font-medium text-black/70">
              {startItem}-{endItem}
            </span>{" "}
            of <span className="font-medium text-black/70">{totalUsers}</span>{" "}
            users
          </p>

          {totalPages > 1 && (
            <Pagination className="mx-0 w-auto justify-end">
              <PaginationContent className="gap-1">
                {/* PREVIOUS */}

                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentPage === 1}
                    onClick={() =>
                      setPage((current) => Math.max(1, current - 1))
                    }
                    className="hover:bg-cream size-8 rounded-full text-black/40 hover:text-black disabled:opacity-20"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </PaginationItem>

                {/* PAGES */}

                {pages.map((item, index) => {
                  const previous = pages[index - 1];

                  const ellipsis = index > 0 && item - previous > 1;

                  return (
                    <PaginationItem key={item}>
                      {ellipsis ? (
                        <span className="flex size-8 items-center justify-center text-xs text-black/30">
                          ...
                        </span>
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setPage(item)}
                          className={`size-8 rounded-full text-xs ${
                            currentPage === item
                              ? "bg-black font-semibold text-white hover:bg-black/85 hover:text-white"
                              : "hover:bg-cream text-black/40 hover:text-black"
                          }`}
                        >
                          {item}
                        </Button>
                      )}
                    </PaginationItem>
                  );
                })}

                {/* NEXT */}

                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    className="hover:bg-cream size-8 rounded-full text-black/40 hover:text-black disabled:opacity-20"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
      <ViewUserDrawer
        user={selectedUser}
        open={viewOpen}
        setOpen={setViewOpen}
      />
      <EditUserDrawer
        user={selectedUser}
        open={updateOpen}
        setOpen={setUpdateOpen}
      />
      <AlertDialog open={false} onOpenChange={() => {}}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>User</AlertDialogTitle>
            <AlertDialogDescription>
              User management action.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
