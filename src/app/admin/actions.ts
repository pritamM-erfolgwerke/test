"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  dashboardGroups,
  documentId,
  editSchema,
  loginSchema,
} from "@contracts";
import { cmsFetch, serviceHeaders } from "@/lib/cms";
import {
  adminToken,
  cookieName,
  dashboardRequest,
  isSecure,
  type Group,
} from "@/lib/dashboard";
import { clientAddress, mutationHeaders } from "@/lib/http";

interface ActionState {
  message: string;
  error?: boolean;
}

export async function login(
  _: ActionState,
  input: FormData,
): Promise<ActionState> {
  const data = loginSchema.safeParse(Object.fromEntries(input));
  if (!data.success)
    return { message: "Enter your email and password.", error: true };
  try {
    const headers = await mutationHeaders();
    const response = await cmsFetch("/dashboard/login", {
      method: "POST",
      headers: serviceHeaders(clientAddress(headers)),
      body: JSON.stringify(data.data),
      cache: "no-store",
    });
    if (response.status === 401)
      return {
        message: "The login details could not be verified.",
        error: true,
      };
    if (response.status === 429)
      return { message: "Please wait before trying again.", error: true };
    if (!response.ok)
      return { message: "Login is temporarily unavailable.", error: true };
    const session: { token: string; maxAge: number } = await response.json();
    if (
      !/^[a-f0-9]{64}$/.test(session.token) ||
      !Number.isSafeInteger(session.maxAge)
    )
      throw new Error("Invalid session");
    (await cookies()).set(cookieName(), session.token, {
      httpOnly: true,
      sameSite: "strict",
      secure: isSecure(),
      path: "/",
      maxAge: session.maxAge,
    });
  } catch {
    return { message: "Login is temporarily unavailable.", error: true };
  }
  redirect("/admin");
}

export async function logout() {
  await mutationHeaders();
  const token = await adminToken();
  if (token) {
    const response = await dashboardRequest("/session", token, {
      method: "DELETE",
    });
    if (!response.ok && response.status !== 401)
      throw new Error("Logout is temporarily unavailable.");
  }
  (await cookies()).delete(cookieName());
  redirect("/admin/login");
}

export async function edit(
  group: Group,
  id: string,
  _: ActionState,
  input: FormData,
): Promise<ActionState> {
  const data = editSchema.safeParse(Object.fromEntries(input));
  const invalid = {
    message: "Check the status and notes, then try again.",
    error: true,
  };
  if (
    !data.success ||
    !dashboardGroups.includes(group) ||
    !documentId.safeParse(id).success
  )
    return invalid;
  const token = await adminToken();
  if (!token) redirect("/admin/login");
  let response: Response;
  try {
    await mutationHeaders();
    response = await dashboardRequest(`/${group}/${id}`, token, {
      method: "PATCH",
      body: JSON.stringify(data.data),
    });
  } catch {
    return { message: "The submission could not be saved.", error: true };
  }
  if (response.status === 401) redirect("/admin/login");
  if (!response.ok)
    return { message: "The submission could not be saved.", error: true };
  revalidatePath(`/admin/${group}/${id}`);
  return { message: "Changes saved." };
}
