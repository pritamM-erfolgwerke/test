"use client";

import { Eye, EyeOff } from "lucide-react";
import { useActionState, useId, useState } from "react";
import { edit, login } from "./actions";
import type { Group, State } from "@/lib/dashboard";

const initial: { message: string; error?: boolean } = { message: "" };

export function LoginForm() {
  const [status, action, pending] = useActionState(login, initial);
  const [showPassword, setShowPassword] = useState(false);
  const passwordId = useId();

  return (
    <form className="ops-form" action={action}>
      <label>
        Email or username
        <input
          className="field"
          name="identifier"
          autoComplete="username"
          maxLength={254}
          required
        />
      </label>
      <div className="grid gap-1">
        <label htmlFor={passwordId}>Password</label>
        <div className="relative">
          <input
            id={passwordId}
            className="field pr-12"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            required
            maxLength={256}
          />
          <button
            type="button"
            className="absolute inset-y-1 right-1 grid w-10 cursor-pointer place-items-center rounded-md text-cooperion-muted hover:bg-cooperion-grey hover:text-cooperion-ink"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-controls={passwordId}
            onClick={() => setShowPassword((visible) => !visible)}
          >
            {showPassword ? (
              <EyeOff size={20} aria-hidden="true" />
            ) : (
              <Eye size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {status.message && (
        <p role="alert" className="request-errors">
          {status.message}
        </p>
      )}
      <button className="btn btn--ink" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function EditForm({
  group,
  id,
  value,
  options,
  notes,
}: {
  group: Group;
  id: string;
  value: State;
  options: [State, string][];
  notes?: string;
}) {
  const [status, action, pending] = useActionState(
    edit.bind(null, group, id),
    initial,
  );
  return (
    <form className="ops-form" action={action}>
      <label>
        Status
        <select name="state" defaultValue={value}>
          {options.map(([state, label]) => (
            <option key={state} value={state}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Internal notes
        <textarea
          name="internalNotes"
          rows={6}
          maxLength={6000}
          defaultValue={notes ?? ""}
        />
      </label>
      {status.message && (
        <p
          role={status.error ? "alert" : "status"}
          className={status.error ? "request-errors" : "text-cooperion-muted"}
        >
          {status.message}
        </p>
      )}
      <button className="btn btn--ink" disabled={pending}>
        {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
