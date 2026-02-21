import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-50 font-sans">
        {/* Sidebar */}
        <nav className="w-64 bg-slate-900 text-white p-6 flex flex-col fixed h-full">
          <div className="mb-10">
            <h1 className="text-2xl font-bold tracking-tight">VC INTEL</h1>
            <p className="text-xs text-slate-400">INTELLIGENCE TOOL</p>
          </div>
          <div className="flex flex-col gap-2">
            <Link href="/" className="p-3 hover:bg-slate-800 rounded-lg transition">🏠 Dashboard</Link>
            <Link href="/lists" className="p-3 hover:bg-slate-800 rounded-lg transition">📋 My Lists</Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-10">
          <div className="max-w-5xl mx-auto">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}