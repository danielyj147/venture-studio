import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { getQueue } from "@/lib/data";

export const metadata: Metadata = {
  title: "Venture Studio",
  description: "Portfolio dashboard",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const queue = await getQueue();
  const pendingCount = queue.filter((q) => q.status === "pending").length;

  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Nav pendingCount={pendingCount} />
        <main className="ml-48 min-h-screen p-6">{children}</main>
      </body>
    </html>
  );
}
