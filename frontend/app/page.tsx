import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        padding: 32,
        display: "flex",
        flexDirection: "column",
        gap: 12
      }}
    >
      <h1 style={{ margin: 0 }}>Minimal Auth Stub</h1>
      <p style={{ margin: 0 }}>Use the login page to test the flow.</p>
      <Link href="/login">Go to /login</Link>
    </main>
  );
}
