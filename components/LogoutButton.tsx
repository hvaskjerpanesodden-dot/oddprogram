"use client"

import { signOut } from "next-auth/react"

export default function LogoutButton() {
  return (
    <button className="btn-secondary" onClick={() => signOut()}>
      Logg ut
    </button>
  )
}
