import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Contact — Send a Project Brief | Abbah Consulting",
      description:
        "Tell Abbah Consulting about the work you want done. Submit a project brief — name, email, and up to 1,000 words describing the problem.",
      path: "/contact",
    }),
  component: ContactPage,
});

const MAX_WORDS = 1000;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name." })
    .max(120, { message: "Name must be under 120 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Enter a valid email address." })
    .max(255, { message: "Email must be under 255 characters." }),
  description: z
    .string()
    .trim()
    .min(20, { message: "Tell us a little more — at least a couple of sentences." })
    .max(8000, { message: "Description is too long." })
    .refine((val) => countWords(val) <= MAX_WORDS, {
      message: `Please keep the description to ${MAX_WORDS} words or fewer.`,
    }),
});

type FormValues = z.infer<typeof schema>;

const zodFormResolver: Resolver<FormValues> = async (values) => {
  const result = schema.safeParse(values);
  if (result.success) {
    return { values: result.data, errors: {} };
  }
  const errors: Record<string, { type: string; message: string }> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) {
      errors[key] = { type: issue.code ?? "validation", message: issue.message };
    }
  }
  return { values: {} as FormValues, errors: errors as never };
};

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodFormResolver,
    defaultValues: { name: "", email: "", description: "" },
    mode: "onTouched",
  });

  const description = watch("description") ?? "";
  const wordCount = useMemo(() => countWords(description), [description]);
  const overLimit = wordCount > MAX_WORDS;

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      // NOTE: Client-side stub retained intentionally until backend endpoint is connected.
      await new Promise((r) => setTimeout(r, 700));
      toast.success("Brief received", {
        description: `Thanks, ${values.name.split(" ")[0]}. We will be in touch shortly.`,
      });
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-10 lg:pt-24">
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.05] text-ink text-balance">
            Tell us about the work.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            The clearer the brief, the sharper our first response. Up to 1,000 words — share
            context, constraints, and the outcome you are chasing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="border border-border-strong bg-card p-6 sm:p-8 lg:col-span-8 lg:p-10"
            noValidate
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-ink">
                  Your name
                </Label>
                <Input
                  id="name"
                  autoComplete="name"
                  placeholder="e.g. Adaeze Okafor"
                  className="mt-2"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="mt-2 text-xs font-medium text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-ink">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="mt-2"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-2 text-xs font-medium text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <Label htmlFor="description" className="text-sm font-medium text-ink">
                  Project description{" "}
                  <span className="font-normal text-ink-muted">(up to 1,000 words)</span>
                </Label>
                <span
                  aria-live="polite"
                  className={`font-mono-num text-xs ${
                    overLimit ? "font-medium text-destructive" : "text-ink-muted"
                  }`}
                >
                  {wordCount} / {MAX_WORDS} words
                </span>
              </div>
              <Textarea
                id="description"
                rows={12}
                placeholder="What is the business? What are you trying to achieve? What is getting in the way? Any timeline or budget context helps."
                className="mt-2 min-h-[260px] resize-y leading-relaxed"
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? "description-error" : undefined}
                {...register("description")}
              />
              {errors.description && (
                <p
                  id="description-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-destructive"
                >
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-ink-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                Every brief is treated as confidential.
              </p>
              <Button type="submit" size="lg" disabled={submitting || overLimit}>
                {submitting ? (
                  "Sending…"
                ) : (
                  <>
                    Send brief <Send className="ml-1 h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* SIDE PANEL */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="border-t-2 border-ink pt-5">
              <div className="eyebrow text-gold">What happens next</div>
              <ol className="mt-5 space-y-5 text-sm leading-relaxed text-ink-soft">
                <li className="flex gap-3.5">
                  <span className="font-mono-num shrink-0 text-xs text-teal pt-0.5">01</span>
                  <span>We read your brief properly — usually the same business day.</span>
                </li>
                <li className="flex gap-3.5">
                  <span className="font-mono-num shrink-0 text-xs text-teal pt-0.5">02</span>
                  <span>We come back with clarifying questions or a short proposed approach.</span>
                </li>
                <li className="flex gap-3.5">
                  <span className="font-mono-num shrink-0 text-xs text-teal pt-0.5">03</span>
                  <span>If it is a fit, we book a 30-minute consultation and scope the work.</span>
                </li>
              </ol>
            </div>

            <div className="border-t border-border-strong pt-5">
              <div className="eyebrow text-gold">Direct</div>
              <div className="mt-4 space-y-3.5 text-sm text-ink-soft">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <span>Direct email is being finalised — please use the brief form for now.</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <span>Operating from Nigeria, working with clients across West Africa.</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
