"use client";

import { useState, useEffect } from "react";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import { useFramework, categories } from "./FrameworkContext";

export default function InterviewFramework() {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sidebarOpen');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });
  const { selectedCategory, setSelectedCategory } = useFramework();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('sidebarOpen', String(isOpen));
    }
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-3 py-4 rounded-r-lg shadow-lg hover:bg-blue-700 transition-colors z-50"
        aria-label="Open Interview Framework"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed left-0 top-0 h-full w-64 sm:w-72 md:w-80 bg-white border-r border-gray-200 shadow-2xl z-50 flex flex-col transition-all">
      {/* Header */}
      <div className="bg-blue-600 text-white px-3 sm:px-4 py-3 flex items-center justify-between flex-shrink-0">
        <h2 className="text-base sm:text-lg font-semibold truncate">Interview Framework</h2>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1.5 hover:bg-blue-700 rounded transition-colors flex-shrink-0"
          aria-label="Close"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Category List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full text-left px-2 sm:px-3 md:px-4 py-2 sm:py-3 mb-2 rounded-lg border transition-colors ${
                selectedCategory === category.id
                  ? "bg-blue-50 border-blue-300 text-blue-900"
                  : "border-gray-200 hover:bg-gray-50 hover:border-blue-300"
              }`}
            >
              <div className="text-xs sm:text-sm font-medium line-clamp-2">
                {category.title}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
