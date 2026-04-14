import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import GeneratorClient from "./GeneratorClient"

export default async function GeneratorPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/")
  return <GeneratorClient />
}
