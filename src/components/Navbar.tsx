"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-red-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Palestine & Israel Issue</h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/history">History</Link>
          <Link href="/causes">Causes</Link>
          <Link href="/impacts">Impacts</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
