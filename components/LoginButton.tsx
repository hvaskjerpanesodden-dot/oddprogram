"use client"

import { signIn } from "next-auth/react"

export default function LoginButton() {
  return (
    <button className="btn-primary" onClick={() => signIn("google")}>
      Logg inn med Google
    </button>
  )
}
