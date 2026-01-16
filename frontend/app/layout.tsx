import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Minimal Login",
  description: "Minimal secure login workflow stub"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Tahoma, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
