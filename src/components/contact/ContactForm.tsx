"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { contactSchema } from "@/lib/validations/contact.schema";
import type {
  ContactApiResponse,
  ContactField,
  ContactFormValues,
} from "@/types/contact";
import { cn } from "@/lib/utils";

type FormStatus =
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | null;

const FIELD_ORDER: ContactField[] = ["name", "email", "subject", "message"];

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;

      if (response.ok && data?.success) {
        reset();
        setStatus({
          type: "success",
          message:
            "Thanks — your message has been sent. I’ll get back to you by email.",
        });
        return;
      }

      let firstInvalid: ContactField | undefined;
      for (const field of FIELD_ORDER) {
        const message = data?.fieldErrors?.[field];
        if (message) {
          setError(field, { type: "server", message });
          firstInvalid ??= field;
        }
      }
      if (firstInvalid) setFocus(firstInvalid);

      setStatus({
        type: "error",
        message: data?.message || "Unable to send message. Please try again.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to send message. Check your connection and try again.",
      });
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-busy={isSubmitting}
      className="relative"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="John Doe"
            className="field-input"
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name?.message && (
            <p id="name-error" className="mt-1.5 text-sm text-danger">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="john@company.com"
            className="field-input"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email?.message && (
            <p id="email-error" className="mt-1.5 text-sm text-danger">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="field-label">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          autoComplete="off"
          placeholder="Junior .NET Developer role"
          className="field-input"
          aria-invalid={errors.subject ? "true" : undefined}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
        {errors.subject?.message && (
          <p id="subject-error" className="mt-1.5 text-sm text-danger">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          placeholder="Tell me a little about the role, team, or project."
          className="field-input"
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message?.message && (
          <p id="message-error" className="mt-1.5 text-sm text-danger">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="cut-btn is-solid min-h-12 w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2
                aria-hidden="true"
                className="h-[18px] w-[18px] animate-spin"
              />
              Sending...
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="h-[17px] w-[17px]" />
              Send message
            </>
          )}
        </button>
        <p className="text-sm leading-6 text-ink-soft">
          Your details are only used to reply to this message.
        </p>
      </div>

      <div className="mt-5">
        <AnimatePresence mode="wait" initial={false}>
          {status && (
            <motion.p
              key={status.type}
              role={status.type === "error" ? "alert" : "status"}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "form-status",
                status.type === "success" ? "is-success" : "is-error",
              )}
            >
              {status.type === "success" ? (
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-[18px] w-[18px] shrink-0"
                />
              ) : (
                <AlertCircle
                  aria-hidden="true"
                  className="mt-0.5 h-[18px] w-[18px] shrink-0"
                />
              )}
              <span>{status.message}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
