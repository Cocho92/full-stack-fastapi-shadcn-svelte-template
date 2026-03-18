import type { QueryClient } from "@tanstack/svelte-query"
import { get, writable } from "svelte/store"
import { LoginService, UsersService } from "@/client"
import { goto } from "$app/navigation"

const storedToken =
  typeof localStorage !== "undefined"
    ? localStorage.getItem("access_token")
    : null

export const accessToken = writable<string | null>(storedToken)

accessToken.subscribe((token) => {
  if (typeof localStorage === "undefined") return
  if (token) {
    localStorage.setItem("access_token", token)
  } else {
    localStorage.removeItem("access_token")
  }
})

export const isLoggedIn = () => get(accessToken) !== null

export function logout(queryClient?: QueryClient) {
  accessToken.set(null)
  queryClient?.clear()
  goto("/login")
}

export async function login(data: { username: string; password: string }) {
  const response = await LoginService.loginAccessToken({ formData: data })
  accessToken.set(response.access_token)
}

export async function registerUser(data: {
  email: string
  full_name?: string
  password: string
}) {
  await UsersService.registerUser({ requestBody: data })
}
