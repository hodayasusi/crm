// SearchPageHeader.jsx
import React from "react";

export default function SearchPageHeader({ children }) {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white p-8 rounded-b-3xl shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800/20"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <div>
            <h1 className="text-4xl font-bold">מערכת ניהול PAI</h1>
            <p className="text-gray-300 mb-6 text-lg">
              מצא לקוחות ומשווקים במהירות וביעילות.
            </p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
