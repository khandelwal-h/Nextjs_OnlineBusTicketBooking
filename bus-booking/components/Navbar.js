"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const pathname = usePathname()

  // Simple style object
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  }

  const linkStyle = (isActive) => ({
    textDecoration: "none",
    color: isActive ? "#ff4d4f" : "#333",
    fontWeight: isActive ? "bold" : "normal",
    fontSize: "16px",
  })

  return (
    <nav style={navStyle}>
      <h2 style={{ margin: 0 }}>BusBook</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/" style={linkStyle(pathname === "/")}>
          Home
        </Link>

        <Link href="/buses" style={linkStyle(pathname.startsWith("/buses"))}>
          Buses
        </Link>

       

        <Link href="/dashboard" style={linkStyle(pathname === "/dashboard")}>
          Dashboard
        </Link>
      </div>
    </nav>
  )
}