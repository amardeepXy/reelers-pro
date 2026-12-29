"use client";

import {
  AuthFormMode,
  AuthFormValues,
  createAuthFormSchema,
} from "@/features/auth/schema";
import { authClient } from "@/lib/authClient";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Film } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

type AuthFormProps = {
  mode: AuthFormMode;
};

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="text-xs font-normal text-rose-600">
      {message}
    </p>
  );
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const [requestError, setRequestError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(createAuthFormSchema(mode)),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      identifier: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setRequestError(null);
    setSuccessMessage(null);

    try {
      if (isSignup) {
        const { error } = await authClient.signUp.email({
          name: values.name.trim(),
          username: values.username.trim(),
          email: values.email.trim(),
          password: values.password,
        });

        if (error) {
          setRequestError(error.message ?? "Unable to create your account.");
          return;
        }

        setSuccessMessage(
          "Your account is ready. Check your email to verify your address before signing in.",
        );
        return;
      }

      const identifier = values.identifier.trim();
      const result = identifier.includes("@")
        ? await authClient.signIn.email({
            email: identifier,
            password: values.password,
          })
        : await authClient.signIn.username({
            username: identifier,
            password: values.password,
          });

      if (result.error) {
        setRequestError(result.error.message ?? "Unable to sign in.");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : "Authentication could not be completed. Please try again.",
      );
    }
  });

  return (
    <div className="mx-auto w-full max-w-[440px] px-5 py-12 sm:px-8">
      <Link
        href="/"
        className="mb-12 inline-flex items-center gap-2 font-bold tracking-tight"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-[#7c3aed] text-white">
          <Film size={20} aria-hidden="true" />
        </span>
        <span className="text-lg">reelers</span>
      </Link>

      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
        {isSignup ? "Join the community" : "Welcome back"}
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-[#211b2a]">
        {isSignup ? "Create your account" : "Sign in to Reelers"}
      </h1>
      <p className="mt-2 text-sm leading-6 text-[#716a78]">
        {isSignup
          ? "Find your people, share your perspective, and make every second count."
          : "Your next favorite reel is waiting for you."}
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        {isSignup && (
          <>
            <label className="block space-y-2 text-sm font-medium text-[#38323e]">
              Name
              <input
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                {...register("name")}
                className="w-full rounded-xl border border-[#e6e1ea] bg-white px-4 py-3 outline-none transition placeholder:text-[#aaa3b0] focus:border-[#8b5cf6] focus:ring-4 focus:ring-violet-100"
                placeholder="Your name"
              />
              <FieldError id="name-error" message={errors.name?.message} />
            </label>
            <label className="block space-y-2 text-sm font-medium text-[#38323e]">
              Username
              <input
                autoComplete="username"
                aria-invalid={Boolean(errors.username)}
                aria-describedby={
                  errors.username ? "username-error" : undefined
                }
                {...register("username")}
                className="w-full rounded-xl border border-[#e6e1ea] bg-white px-4 py-3 outline-none transition placeholder:text-[#aaa3b0] focus:border-[#8b5cf6] focus:ring-4 focus:ring-violet-100"
                placeholder="Choose a username"
              />
              <FieldError
                id="username-error"
                message={errors.username?.message}
              />
            </label>
          </>
        )}

        <label className="block space-y-2 text-sm font-medium text-[#38323e]">
          {isSignup ? "Email" : "Email or username"}
          <input
            type={isSignup ? "email" : "text"}
            autoComplete={isSignup ? "email" : "username"}
            aria-invalid={Boolean(
              isSignup ? errors.email : errors.identifier,
            )}
            aria-describedby={
              isSignup
                ? errors.email
                  ? "email-error"
                  : undefined
                : errors.identifier
                  ? "identifier-error"
                  : undefined
            }
            {...register(isSignup ? "email" : "identifier")}
            className="w-full rounded-xl border border-[#e6e1ea] bg-white px-4 py-3 outline-none transition placeholder:text-[#aaa3b0] focus:border-[#8b5cf6] focus:ring-4 focus:ring-violet-100"
            placeholder={
              isSignup ? "you@example.com" : "you@example.com or username"
            }
          />
          {isSignup ? (
            <FieldError id="email-error" message={errors.email?.message} />
          ) : (
            <FieldError
              id="identifier-error"
              message={errors.identifier?.message}
            />
          )}
        </label>

        <label className="block space-y-2 text-sm font-medium text-[#38323e]">
          Password
          <input
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "password-error" : undefined
            }
            {...register("password")}
            className="w-full rounded-xl border border-[#e6e1ea] bg-white px-4 py-3 outline-none transition placeholder:text-[#aaa3b0] focus:border-[#8b5cf6] focus:ring-4 focus:ring-violet-100"
            placeholder={isSignup ? "At least 8 characters" : "Your password"}
          />
          <FieldError
            id="password-error"
            message={errors.password?.message}
          />
        </label>

        {requestError && (
          <p
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {requestError}
          </p>
        )}
        {successMessage && (
          <p
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            {successMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7c3aed] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-[#6d28d9] disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting
            ? "Please wait..."
            : isSignup
              ? "Create account"
              : "Sign in"}
          {!isSubmitting && <ArrowRight size={17} aria-hidden="true" />}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#716a78]">
        {isSignup ? "Already have an account?" : "New to Reelers?"}{" "}
        <Link
          href={isSignup ? "/signin" : "/signup"}
          className="font-semibold text-[#6d28d9] hover:underline"
        >
          {isSignup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
