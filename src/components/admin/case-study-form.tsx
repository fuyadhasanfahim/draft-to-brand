"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  IconArrowLeft,
  IconLoader2,
  IconPhotoPlus,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import Link from "next/link";
import { cn, slugify } from "@/lib/utils";
import { useUIStore } from "@/lib/stores/ui-store";
import {
  caseStudyFormSchema,
  MAX_METRICS,
  type CaseStudyFormValues,
} from "@/lib/case-study-schema";
import {
  caseStudyKeys,
  createCaseStudy,
  updateCaseStudy,
  uploadImage,
  type CaseStudyDTO,
} from "@/lib/api/case-studies";
import { ImageDropzone } from "./image-dropzone";
import { MarkdownImport } from "./markdown-import";
import { PageHeader } from "./page-header";

const inputClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-foreground/30";

function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-[color:var(--color-primary-text)]">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}

type SubmitTarget = "draft" | "published" | "keep";

const fieldNames: Record<keyof CaseStudyFormValues, string> = {
  title: "title",
  slug: "slug",
  client: "client",
  industry: "industry",
  year: "year",
  summary: "summary",
  coverImage: "cover image",
  metrics: "key numbers",
  content: "content",
  seoTitle: "SEO title",
  seoDescription: "SEO description",
};

const noDetails: Partial<CaseStudyFormValues> = {
  title: "",
  slug: "",
  client: "",
  industry: "",
  year: "",
  summary: "",
  metrics: [],
  seoTitle: "",
  seoDescription: "",
};

// Images the site's security policy will not load
const outsideImage = /!\[[^\]]*\]\((?!https:\/\/res\.cloudinary\.com\/)[^)]+\)/g;

export function CaseStudyForm({
  mode,
  caseStudy,
}: {
  mode: "create" | "edit";
  caseStudy?: CaseStudyDTO;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setEditorDirty = useUIStore((s) => s.setEditorDirty);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    setError,
    formState: { errors, isDirty },
  } = useForm<CaseStudyFormValues>({
    resolver: zodResolver(caseStudyFormSchema),
    defaultValues: {
      title: caseStudy?.title ?? "",
      slug: caseStudy?.slug ?? "",
      client: caseStudy?.client ?? "",
      industry: caseStudy?.industry ?? "",
      year: caseStudy?.year ?? "",
      summary: caseStudy?.summary ?? "",
      coverImage: caseStudy?.coverImage ?? "",
      metrics: caseStudy?.metrics ?? [],
      content: caseStudy?.content ?? "",
      seoTitle: caseStudy?.seoTitle ?? "",
      seoDescription: caseStudy?.seoDescription ?? "",
    },
  });
  const metrics = useFieldArray({ control, name: "metrics" });

  const [pendingTarget, setPendingTarget] = useState<SubmitTarget | null>(null);

  const fillFromFile = (found: Partial<CaseStudyFormValues>) => {
    const { coverImage } = found;
    // A cover on another host cannot be shown, so it stays for the upload box
    const badCover =
      !!coverImage &&
      !caseStudyFormSchema.shape.coverImage.safeParse(coverImage).success;
    // A title in Bangla leaves nothing for the web address, so use the client
    const slug =
      slugify(found.slug ?? "") ||
      (slugify(found.title ?? "") ? "" : slugify(found.client ?? ""));
    const values: Partial<CaseStudyFormValues> = {
      ...found,
      ...(slug && { slug }),
      ...(found.metrics && { metrics: found.metrics.slice(0, MAX_METRICS) }),
    };
    if (badCover) delete values.coverImage;

    const names = Object.keys(values) as (keyof CaseStudyFormValues)[];
    if (names.length === 0) {
      toast.error("That file is empty.");
      return;
    }
    const replacing = getValues("content").trim() !== "";
    if (
      replacing &&
      !window.confirm("Replace what is in the form with this file?")
    ) {
      return;
    }
    // A second file must not keep details from the first
    if (replacing && mode === "create") {
      for (const name of Object.keys(noDetails) as (keyof CaseStudyFormValues)[]) {
        setValue(name, noDetails[name]!);
      }
    }

    if (mode === "create") setSlugTouched(!!slug);
    for (const name of names) {
      setValue(name, values[name]!, { shouldDirty: true, shouldValidate: true });
    }
    toast.success(`Filled: ${names.map((n) => fieldNames[n]).join(", ")}`, {
      duration: 6000,
    });
    if (badCover) {
      toast.error("The cover in the file is not on Cloudinary. Upload it below.", {
        duration: 8000,
      });
    }
  };

  // Insert text at the caret in the content textarea, on its own line, without
  // the textarea jumping to the top (setting .value resets scrollTop).
  const contentRef = useRef<HTMLTextAreaElement | null>(null);
  const insertToken = (token: string) => {
    const el = contentRef.current;
    if (!el) return;

    const { selectionStart: start, selectionEnd: end, value } = el;
    const before = value.slice(0, start);
    const after = value.slice(end);
    const lead =
      before === "" || before.endsWith("\n\n")
        ? ""
        : before.endsWith("\n")
          ? "\n"
          : "\n\n";
    const trail =
      after === "" || after.startsWith("\n\n")
        ? ""
        : after.startsWith("\n")
          ? "\n"
          : "\n\n";

    const next = before + lead + token + trail + after;
    const caret = before.length + lead.length + token.length;

    setValue("content", next, { shouldDirty: true, shouldValidate: true });

    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      try {
        el.setSelectionRange(caret, caret);
      } catch {
        /* ignore */
      }
      // Keep the insertion point roughly where it was.
      if (next.length > 0 && el.scrollHeight > el.clientHeight) {
        el.scrollTop = Math.max(
          0,
          (caret / next.length) * el.scrollHeight - el.clientHeight / 3,
        );
      }
    });
  };

  const addImage = async (file: File) => {
    setUploading(true);
    try {
      const url = await uploadImage(file);
      insertToken(`![${file.name.replace(/\.[^.]+$/, "")}](${url})`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const contentValue = useWatch({ control, name: "content" });
  const outsideImages = contentValue.match(outsideImage)?.length ?? 0;

  // Keep the slug in sync with the title until the user edits it themselves.
  const titleValue = useWatch({ control, name: "title" });
  useEffect(() => {
    if (!slugTouched && titleValue) {
      setValue("slug", slugify(titleValue), { shouldValidate: true });
    }
  }, [titleValue, slugTouched, setValue]);

  // Unsaved-changes guard.
  useEffect(() => {
    setEditorDirty(isDirty);
    return () => setEditorDirty(false);
  }, [isDirty, setEditorDirty]);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  const mutation = useMutation({
    mutationFn: async ({
      values,
      target,
    }: {
      values: CaseStudyFormValues;
      target: SubmitTarget;
    }) => {
      if (mode === "create") {
        return createCaseStudy({
          ...values,
          status: target === "published" ? "published" : "draft",
        });
      }
      return updateCaseStudy(caseStudy!.id, {
        ...values,
        ...(target === "keep" ? {} : { status: target }),
      });
    },
    onSuccess: (_saved, { target }) => {
      queryClient.invalidateQueries({ queryKey: caseStudyKeys.all });
      setEditorDirty(false);
      toast.success(
        target === "published"
          ? "Published"
          : target === "draft" && mode === "edit"
            ? "Moved to draft"
            : "Saved",
      );
      router.push("/admin/case-studies");
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      if (/slug/i.test(message)) {
        setError("slug", { message });
      } else {
        toast.error(message);
      }
    },
    onSettled: () => setPendingTarget(null),
  });

  const submit = (target: SubmitTarget) =>
    handleSubmit((values) => {
      setPendingTarget(target);
      mutation.mutate({ values, target });
    });

  const busy = mutation.isPending;
  const isPublished = caseStudy?.status === "published";

  return (
    <form className="flex flex-col gap-8 pb-24">
      <PageHeader
        title={mode === "create" ? "New case study" : "Edit case study"}
        actions={
          <Link
            href="/admin/case-studies"
            aria-label="Back to all case studies"
            title="Back to all case studies"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <IconArrowLeft size={15} stroke={2} />
            Back
          </Link>
        }
      />

      <MarkdownImport onImport={fillFromFile} />

      <div className="glass-card flex flex-col gap-5 rounded-3xl p-6">
        <Field label="Title" htmlFor="title" error={errors.title?.message}>
          <input
            id="title"
            autoFocus
            {...register("title")}
            className={cn(inputClass, errors.title && "border-primary/50")}
          />
        </Field>

        <Field
          label="Slug"
          htmlFor="slug"
          hint="The page address: /case-studies/your-slug"
          error={errors.slug?.message}
        >
          <input
            id="slug"
            {...register("slug", {
              onChange: () => setSlugTouched(true),
            })}
            className={cn(inputClass, "font-mono", errors.slug && "border-primary/50")}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Client" htmlFor="client" error={errors.client?.message}>
            <input
              id="client"
              {...register("client")}
              className={cn(inputClass, errors.client && "border-primary/50")}
            />
          </Field>
          <Field
            label="Industry"
            htmlFor="industry"
            error={errors.industry?.message}
          >
            <input id="industry" {...register("industry")} className={inputClass} />
          </Field>
          <Field label="Year" htmlFor="year" error={errors.year?.message}>
            <input id="year" {...register("year")} className={inputClass} />
          </Field>
        </div>

        <Field
          label="Summary"
          htmlFor="summary"
          hint="Two sentences for the card, the top of the page and search results."
          error={errors.summary?.message}
        >
          <textarea
            id="summary"
            rows={2}
            {...register("summary")}
            className={cn(inputClass, "resize-y")}
          />
        </Field>
      </div>

      <div className="glass-card flex flex-col gap-3 rounded-3xl p-6">
        <div>
          <span className="text-sm font-medium">Key numbers</span>
          <p className="mt-0.5 text-xs text-muted">
            Up to {MAX_METRICS}. The first one is shown the largest.
          </p>
        </div>
        {metrics.fields.map((field, i) => {
          const error =
            errors.metrics?.[i]?.value?.message ??
            errors.metrics?.[i]?.label?.message;
          return (
            <div key={field.id}>
              <div className="flex gap-2">
                <input
                  {...register(`metrics.${i}.value`)}
                  aria-label={`Number ${i + 1}`}
                  placeholder="+140%"
                  className={cn(inputClass, "w-32 shrink-0 font-semibold")}
                />
                <input
                  {...register(`metrics.${i}.label`)}
                  aria-label={`What number ${i + 1} measures`}
                  placeholder="Page engagement"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => metrics.remove(i)}
                  aria-label={`Remove number ${i + 1}`}
                  className="shrink-0 rounded-lg px-2 text-muted transition-colors hover:bg-primary/10 hover:text-[color:var(--color-primary-text)]"
                >
                  <IconTrash size={16} stroke={2} />
                </button>
              </div>
              {error && (
                <p className="mt-1 text-xs text-[color:var(--color-primary-text)]">
                  {error}
                </p>
              )}
            </div>
          );
        })}
        {metrics.fields.length < MAX_METRICS && (
          <button
            type="button"
            onClick={() => metrics.append({ value: "", label: "" })}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <IconPlus size={15} stroke={2} />
            Add a number
          </button>
        )}
      </div>

      <div className="glass-card flex flex-col gap-2 rounded-3xl p-6">
        <span className="text-sm font-medium">Cover image</span>
        <Controller
          control={control}
          name="coverImage"
          render={({ field }) => (
            <ImageDropzone value={field.value} onChange={field.onChange} />
          )}
        />
      </div>

      <div className="glass-card flex flex-col gap-3 rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <label htmlFor="content" className="text-sm font-medium">
              Content
            </label>
            <p className="mt-0.5 text-xs text-muted">
              Markdown. Start each part with ## and a heading.
            </p>
          </div>
          <label
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition-colors focus-within:outline-2 focus-within:outline-primary hover:bg-foreground/5 hover:text-foreground",
              uploading && "pointer-events-none opacity-60",
            )}
          >
            {uploading ? (
              <IconLoader2 size={15} className="animate-spin" />
            ) : (
              <IconPhotoPlus size={15} stroke={2} />
            )}
            {uploading ? "Uploading" : "Add image"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) addImage(file);
              }}
            />
          </label>
        </div>

        {(() => {
          const { ref: registerRef, ...contentField } = register("content");
          return (
            <textarea
              id="content"
              rows={18}
              {...contentField}
              ref={(el) => {
                registerRef(el);
                contentRef.current = el;
              }}
              className={cn(
                inputClass,
                "resize-y font-mono leading-relaxed",
                errors.content && "border-primary/50",
              )}
            />
          );
        })()}
        {outsideImages > 0 && (
          <p className="text-xs text-[color:var(--color-primary-text)]">
            {outsideImages === 1 ? "1 image is" : `${outsideImages} images are`}{" "}
            linked from another site and will not show. Replace with Add image.
          </p>
        )}
        {errors.content && (
          <p className="text-xs text-[color:var(--color-primary-text)]">
            {errors.content.message}
          </p>
        )}
      </div>

      <details className="glass-card rounded-3xl p-6">
        <summary className="cursor-pointer text-sm font-medium">
          SEO overrides <span className="text-muted">(optional)</span>
        </summary>
        <div className="mt-5 flex flex-col gap-5">
          <Field
            label="SEO title"
            htmlFor="seoTitle"
            hint="Defaults to the title."
            error={errors.seoTitle?.message}
          >
            <input id="seoTitle" {...register("seoTitle")} className={inputClass} />
          </Field>
          <Field
            label="SEO description"
            htmlFor="seoDescription"
            hint="Defaults to the summary."
            error={errors.seoDescription?.message}
          >
            <textarea
              id="seoDescription"
              rows={2}
              {...register("seoDescription")}
              className={cn(inputClass, "resize-y")}
            />
          </Field>
        </div>
      </details>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/85 backdrop-blur md:pl-64">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-3 md:px-10">
          <p className="text-xs text-muted">
            {isDirty ? "Unsaved changes" : "All changes saved"}
          </p>
          <div className="flex items-center gap-2">
            {mode === "create" ? (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={submit("draft")}
                  aria-label="Save as a draft (not shown on the site)"
                  title="Save as a draft (not shown on the site)"
                  className="btn-secondary px-4 py-2 text-sm disabled:opacity-60"
                >
                  {busy && pendingTarget === "draft"
                    ? "Saving"
                    : "Save draft"}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={submit("published")}
                  aria-label="Publish now and show it on the site"
                  title="Publish now and show it on the site"
                  className="btn-primary px-4 py-2 text-sm disabled:opacity-60"
                >
                  {busy && pendingTarget === "published"
                    ? "Publishing"
                    : "Publish"}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={submit(isPublished ? "draft" : "published")}
                  aria-label={
                    isPublished
                      ? "Unpublish and hide it from the site"
                      : "Publish now and show it on the site"
                  }
                  title={
                    isPublished
                      ? "Unpublish and hide it from the site"
                      : "Publish now and show it on the site"
                  }
                  className="btn-secondary px-4 py-2 text-sm disabled:opacity-60"
                >
                  {busy && pendingTarget !== "keep"
                    ? "Working"
                    : isPublished
                      ? "Unpublish"
                      : "Publish"}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={submit("keep")}
                  aria-label="Save changes (keeps the current published state)"
                  title="Save changes (keeps the current published state)"
                  className="btn-primary px-4 py-2 text-sm disabled:opacity-60"
                >
                  {busy && pendingTarget === "keep"
                    ? "Saving"
                    : "Save changes"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
