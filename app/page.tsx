import Link from "next/link";
import { companies } from "../lib/mock-data"; 

export default function Home() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Company Directory</h1>
          <p className="text-slate-500">Overview of all tracked ventures</p>
        </div>
        <Link href="/lists" className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition-all">
          View My Lists →
        </Link>
      </div>

      {/* Modern Table Design */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-600">COMPANY NAME</th>
              <th className="p-4 text-sm font-semibold text-slate-600">SECTOR</th>
              <th className="p-4 text-sm font-semibold text-slate-600 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companies.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors group">
                <td className="p-4 font-bold text-slate-900">{c.name}</td>
                <td className="p-4">
                  <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md font-semibold uppercase">
                    {c.sector}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <Link 
                    href={`/companies/${c.id}`} 
                    className="text-blue-600 font-bold hover:underline text-sm"
                  >
                    View Profile →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
