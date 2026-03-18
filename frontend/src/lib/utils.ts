import { AxiosError } from "axios"
import { type ClassValue, clsx } from "clsx"
import { toast } from "svelte-sonner"
import { twMerge } from "tailwind-merge"
import type { ApiError } from "@/client"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any }
  ? Omit<T, "children">
  : T
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & {
  ref?: U | null
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
}

function extractErrorMessage(err: ApiError): string {
  if (err instanceof AxiosError) {
    return err.message
  }
  const errDetail = (err.body as any)?.detail
  if (Array.isArray(errDetail) && errDetail.length > 0) {
    return errDetail[0].msg
  }
  return errDetail || "Something went wrong."
}

export function handleError(err: ApiError) {
  const errorMessage = extractErrorMessage(err)
  toast.error("Something went wrong!", { description: errorMessage })
}

export function showSuccessToast(description: string) {
  toast.success("Success!", { description })
}

export function showErrorToast(description: string) {
  toast.error("Something went wrong!", { description })
}
