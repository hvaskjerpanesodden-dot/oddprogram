import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import LoginButton from "@/components/LoginButton"

export default async function Home() {
  const session = await getServerSession(authOptions)
  if (session) redirect("/generator")

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span>PG</span>
        </div>
        <h1>Programgenerator</h1>
        <p>
          Logg inn med bibliotekets Google-konto for å hente hendelser fra
          Google Kalender og generere trykkferdige programmer.
        </p>
        <LoginButton />
      </div>
    </main>
  )
}
