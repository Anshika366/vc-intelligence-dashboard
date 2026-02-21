"use client";
import { useState } from "react";
import { companies as mockData } from "../../lib/mock-data"; 

export default function ListsPage() {
  const [list] = useState(mockData);

  // 1. Logic hamesha return se PEHLE aati hai
  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(list));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "vc_list.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  // 2. Return ke andar sirf design (JSX) hota hai
  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">My Saved Lists</h1>
          
          {/* Export Button sahi jagah par */}
          <button 
            onClick={exportData}
            className="bg-green-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-green-700 shadow-sm transition-all"
          >
            Download JSON Export
          </button>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-semibold text-slate-600 text-sm uppercase">Company</th>
                <th className="p-4 font-semibold text-slate-600 text-sm uppercase">Sector</th>
              </tr>
            </thead>
            <tbody>
              {list.map(c => (
                <tr key={c.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-blue-600">{c.name}</td>
                  <td className="p-4 text-slate-500 text-sm">{c.sector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}