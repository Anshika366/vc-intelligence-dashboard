"use client";
import { useParams } from "next/navigation";
import { companies } from "../../../lib/mock-data"; 
import { useState } from "react";
import Link from "next/link"; // Next.js mein Link hamesha yahan se aata hai

export default function ProfilePage() {
  const params = useParams();
  const id = params?.id; // Safe way to get ID
  
  const company = companies.find((c) => c.id === id);
  const [enriched, setEnriched] = useState(false);

  if (!company) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-red-500 font-bold">Company Not Found</h1>
        <Link href="/" className="text-blue-500 underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-3xl mx-auto font-sans">
      <div className="mb-6">
        <Link href="/" className="text-blue-500 hover:underline text-sm">
          ← Back to Dashboard
        </Link>
      </div>
      
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900">{company.name}</h1>
            <p className="text-slate-500 mt-2 text-lg">{company.sector}</p>
          </div>
          <button 
            onClick={() => setEnriched(true)}
            className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
          >
            {enriched ? "Data Enriched ✨" : "Enrich Data"}
          </button>
        </div>

        {enriched && (
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h2 className="text-xl font-bold text-blue-900 mb-3">AI Report</h2>
            <p className="text-blue-800">
              {company.name} is showing strong market signals.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}