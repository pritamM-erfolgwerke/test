import 'server-only';
import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { z } from 'zod';
import { dashboardGroups, filterSchema, states } from '@contracts';
import { cmsFetch, siteUrl } from './cms';

export type Group = typeof dashboardGroups[number];
export type State = typeof states[number];
export type Filters = z.output<typeof filterSchema>;
export const groupNames: Record<Group, string> = { enquiries: 'Contact enquiries', 'product-requests': 'Product requests' };
export const labels: Record<State, string> = {
  new: 'New', in_review: 'In review', contacted: 'Contacted', resolved: 'Resolved', closed: 'Closed',
};
export interface Item {
  documentId: string;
  fullName: string;
  email: string;
  organization: string;
  createdAt: string;
  state: State;
  requestType?: string;
  productName?: string;
  reference?: string;
}
export interface Details extends Item {
  country?: string;
  message: string;
  internalNotes?: string;
  area?: string;
  timeline?: string;
  budget?: string;
  organizationType?: string;
  partnerType?: string;
  consent: boolean;
}
export interface Index {
  data: Item[];
  meta: { total: number; page: number; pageSize: number; productOptions: { name: string; slug: string }[] };
}

export const isSecure = () => siteUrl().protocol === 'https:';
export const cookieName = () => isSecure() ? '__Host-cooperion-admin' : 'cooperion-admin';
export const adminToken = async () => (await cookies()).get(cookieName())?.value;

export function asGroup(value: string): Group {
  if (!dashboardGroups.includes(value as Group)) notFound();
  return value as Group;
}

export function readFilters(input: Record<string, unknown>) {
  const cleaned = Object.fromEntries(Object.entries(input).filter(([, value]) => typeof value === 'string' && value.length));
  return filterSchema.safeParse(cleaned);
}

export function filterQuery(filters: Filters, page = filters.page) {
  return new URLSearchParams(Object.entries({ ...filters, page }).map(([key, value]) => [key, String(value)]));
}

export async function dashboardRequest(path: string, token: string, init: RequestInit = {}) {
  return cmsFetch('/dashboard' + path, {
    ...init, cache: 'no-store',
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
  });
}

export async function dashboardData<T>(path: string) {
  const token = await adminToken();
  if (!token) redirect('/admin/login');
  const response = await dashboardRequest(path, token);
  if (response.status === 401) redirect('/admin/login');
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('The dashboard is temporarily unavailable.');
  return response.json() as Promise<T>;
}

const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });
export const dateLabel = (value: string) => date.format(new Date(value));
