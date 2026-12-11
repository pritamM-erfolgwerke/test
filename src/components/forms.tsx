"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { messageSchema, requestTypes } from "@contracts";
import type { ContentField, FormCopy, Product } from "@/lib/content-types";
import { localizedPath } from "@/lib/locale";
import { useCart, useSiteLocale } from "./site-chrome";

type RequestInput = z.input<typeof messageSchema>;
type RequestKind = RequestInput["requestType"];
type ProductOption = Pick<Product, "name" | "slug">;
type Prefill = {
  type: RequestKind;
  area?: string;
  product?: string;
  message?: string;
  cart?: boolean;
};
const requestErrors = {
  email: "Geben Sie eine gültige E-Mail-Adresse ein.",
  consent: "Stimmen Sie der Verarbeitung Ihrer Daten zu.",
  productSlug: "Wählen Sie ein Produkt aus.",
} as Partial<Record<FieldPath<RequestInput>, string>>;

export function ContactForm({
  copy,
  products,
  prefill,
}: {
  copy: FormCopy;
  products: ProductOption[];
  prefill: Prefill;
}) {
  const locale = useSiteLocale();
  const german = locale === "de";
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("");
  const key = useRef<string>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const cart = useCart();
  const form = useForm<RequestInput, unknown, z.output<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      requestType: prefill.type,
      fullName: "",
      organization: "",
      email: "",
      area: prefill.area ?? "",
      country: "",
      productSlug: prefill.product ?? "",
      message: prefill.message ?? "",
      consent: false,
      website: "",
    },
  });
  const kind = form.watch("requestType") ?? "solution";
  const { errors, isSubmitting } = form.formState;
  function fieldError(name: FieldPath<RequestInput>) {
    const error = errors[name]?.message;
    return (
      error && (
        <span className="request-errors" id={"error-" + name}>
          {german
            ? (requestErrors[name] ?? "Füllen Sie dieses Feld korrekt aus.")
            : String(error)}
        </span>
      )
    );
  }
  const label = (name: string, fallback: string) =>
    copy.labels[name]?.label || fallback;
  function input(
    name: "fullName" | "organization" | "email" | "country",
    text: string,
    auto: string,
  ) {
    return (
      <label>
        {text}
        <input
          className="field"
          {...form.register(name)}
          type={name === "email" ? "email" : "text"}
          autoComplete={auto}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? "error-" + name : undefined}
          required={name !== "country"}
          maxLength={name === "email" ? 254 : 160}
        />
        {fieldError(name)}
      </label>
    );
  }
  function select(
    name: "area" | "organizationType" | "partnerType" | "timeline" | "budget",
    original: string,
    fallback: string,
  ) {
    const { options = [] } = copy.labels[original] ?? {};
    const placeholder =
      name === "area" || name === "timeline" || name === "budget";
    const currentArea =
      name === "area" && prefill.area && !options.includes(prefill.area)
        ? prefill.area
        : undefined;
    return (
      <label>
        {label(original, fallback)}
        <select {...form.register(name)}>
          {options.map((option, index) => (
            <option
              key={option}
              value={placeholder && index === 0 ? "" : option}
            >
              {option}
            </option>
          ))}
          {currentArea && <option>{currentArea}</option>}
        </select>
        {fieldError(name)}
      </label>
    );
  }

  async function submit(input: z.output<typeof messageSchema>) {
    setStatus("");
    const data = {
      requestType: input.requestType,
      fullName: input.fullName,
      organization: input.organization,
      email: input.email,
      country: input.country,
      message: input.message,
      consent: input.consent,
      website: input.website,
      requestKey: input.requestKey,
      ...(kind === "solution" && {
        area: input.area,
        timeline: input.timeline,
        budget: input.budget,
      }),
      ...(kind === "membership" && {
        organizationType: input.organizationType,
      }),
      ...(kind === "partner" && { partnerType: input.partnerType }),
      ...(kind === "product" && { productSlug: input.productSlug }),
    };
    if (kind === "product" && prefill.cart && cart.items.length) {
      data.message +=
        "\n\nOrder request:\n" +
        cart.items.map((item) => `${item.quantity} × ${item.name}`).join("\n");
      if (data.message.length > 4000) {
        setStatus(
          german
            ? "Bitte kürzen Sie Ihre Nachricht."
            : "Please shorten your message and try again.",
        );
        return;
      }
    }
    try {
      const response = await fetch("/api/forms/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        if (kind === "product" && prefill.cart) cart.clear();
        setSent(true);
        requestAnimationFrame(() => confirmation.current?.focus());
        return;
      }
      if (response.status === 429) {
        setStatus(
          german
            ? "Bitte warten Sie, bevor Sie es erneut versuchen."
            : "Please wait before trying again.",
        );
        return;
      }
    } catch {}
    setStatus(copy.error);
  }
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    key.current ??= crypto.randomUUID();
    form.setValue("requestKey", key.current);
    void form.handleSubmit(submit, () => setStatus(copy.invalid))(event);
  }

  if (sent)
    return (
      <div className="ok" id="request">
        <h2 className="text-section-title" tabIndex={-1} ref={confirmation}>
          {copy.successTitle}
        </h2>
        <p>{copy.successMessage}</p>
        <button
          className="linkbtn"
          onClick={() => {
            key.current = null;
            form.reset();
            setSent(false);
          }}
        >
          {copy.reset}
        </button>
      </div>
    );
  const consent = copy.consent.match(
    /^(.*?)(privacy policy|Datenschutzerklärung)(.*)$/i,
  );
  return (
    <div id="request">
      <nav
        className="tabs contact-tabs"
        aria-label={german ? "Art der Anfrage" : "Type of request"}
      >
        {requestTypes.map((type) => (
          <button
            key={type}
            type="button"
            className="tab"
            aria-current={kind === type}
            onClick={() => {
              form.setValue("requestType", type);
              form.clearErrors();
              setStatus("");
            }}
          >
            {copy.tabs[type] || type}
          </button>
        ))}
      </nav>
      <form className="form" noValidate onSubmit={onSubmit}>
        <input type="hidden" {...form.register("requestType")} />
        <div className="form-id" aria-hidden="true">
          <label>
            Leave this field blank
            <input
              autoComplete="off"
              tabIndex={-1}
              {...form.register("website")}
            />
          </label>
        </div>
        <div className="row2">
          {input("fullName", label("full_name", "Name *"), "name")}
          {input(
            "organization",
            label("organization", "Organization *"),
            "organization",
          )}
        </div>
        <div className="row2">
          {input("email", label("email", "Email *"), "email")}
          {input("country", label("country", "Country"), "country-name")}
        </div>
        {kind === "solution" && select("area", "area", "Area")}
        {kind === "membership" &&
          select("organizationType", "org_type", "Type of organization")}
        {kind === "partner" &&
          select("partnerType", "partner_type", "Partner type")}
        {kind === "product" && (
          <label>
            {label("product", "Product")}
            <select
              {...form.register("productSlug")}
              required
              aria-invalid={!!errors.productSlug}
              aria-describedby={
                errors.productSlug ? "error-productSlug" : undefined
              }
            >
              <option value="">
                {copy.labels.product?.options[0] || "Select a product"}
              </option>
              {products.map((product) => (
                <option key={product.slug} value={product.slug}>
                  {product.name}
                </option>
              ))}
            </select>
            {fieldError("productSlug")}
          </label>
        )}
        {kind === "product" && prefill.cart && cart.items.length > 0 && (
          <p className="text-cooperion-muted">
            {german ? "Bestellanfrage" : "Order request"} ·{" "}
            {cart.items
              .map((item) => `${item.quantity} × ${item.name}`)
              .join(", ")}
          </p>
        )}
        <label>
          {copy.messages[kind] || "Message *"}
          <textarea
            {...form.register("message")}
            rows={5}
            required
            maxLength={4000}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "error-message" : undefined}
          />
          {fieldError("message")}
        </label>
        {kind === "solution" && (
          <div className="row2">
            {select("timeline", "timeline", "Timeline")}
            {select("budget", "budget", "Budget range")}
          </div>
        )}
        <label className="chk">
          <input
            type="checkbox"
            {...form.register("consent")}
            required
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "error-consent" : undefined}
          />
          <span>
            {consent ? (
              <>
                {consent[1]}
                <Link href={localizedPath("/privacy", locale)}>
                  {consent[2]}
                </Link>
                {consent[3]}
              </>
            ) : (
              copy.consent
            )}
            {fieldError("consent")}
          </span>
        </label>
        {status && (
          <p role="alert" className="request-errors">
            {status}
          </p>
        )}
        <div>
          <button
            className="btn btn--ink"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? german
                ? "Wird gesendet …"
                : "Sending…"
              : copy.submit}
          </button>
        </div>
      </form>
    </div>
  );
}

export function Newsletter({
  field,
  success,
  error,
}: {
  field?: ContentField;
  success?: string;
  error?: string;
}) {
  const locale = useSiteLocale();
  const german = locale === "de";
  const retry =
    error || (german ? "Bitte versuchen Sie es erneut." : "Please try again.");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/forms/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      if (response.ok) {
        form.reset();
        setMessage(
          success ||
            (german
              ? "Vielen Dank für Ihre Anmeldung."
              : "Thank you for subscribing."),
        );
      } else {
        setMessage(
          response.status === 429
            ? german
              ? "Bitte warten Sie, bevor Sie es erneut versuchen."
              : "Please wait before trying again."
            : retry,
        );
      }
    } catch {
      setMessage(retry);
    } finally {
      setPending(false);
    }
  }
  return (
    <form className="nl" onSubmit={subscribe}>
      <label className="sr-only" htmlFor="nl-email">
        {field?.altText || (german ? "E-Mail-Adresse" : "Email address")}
      </label>
      <input
        className="field"
        id="nl-email"
        type="email"
        name="email"
        placeholder={
          field?.hint ?? (german ? "Ihre E-Mail-Adresse" : "Your email address")
        }
        autoComplete="email"
        required
        maxLength={254}
      />
      <button className="btn btn--gold" type="submit" disabled={pending}>
        {pending
          ? german
            ? "Anmeldung läuft …"
            : "Subscribing…"
          : field?.copyText || (german ? "Abonnieren" : "Subscribe")}
      </button>
      <label className="form-id" aria-hidden="true">
        Leave blank
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="text-note text-cooperion-muted basis-full">
        <input type="checkbox" name="consent" required />{" "}
        {german ? "Ich akzeptiere die" : "I agree to the"}{" "}
        <Link href={localizedPath("/privacy", locale)}>
          {german ? "Datenschutzerklärung" : "privacy policy"}
        </Link>
        .
      </label>
      {message && (
        <p className="text-note text-cooperion-muted basis-full" role="status">
          {message}
        </p>
      )}
    </form>
  );
}
