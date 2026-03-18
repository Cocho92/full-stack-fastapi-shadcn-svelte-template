import { redirect } from "@sveltejs/kit"
import { isLoggedIn } from "$lib/auth"

export function load() {
  if (!isLoggedIn()) {
    throw redirect(302, "/login")
  }
}
