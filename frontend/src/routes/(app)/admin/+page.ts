import { redirect } from "@sveltejs/kit"
import { UsersService } from "@/client"

export async function load() {
  const user = await UsersService.readUserMe()
  if (!user.is_superuser) {
    throw redirect(302, "/")
  }
}
