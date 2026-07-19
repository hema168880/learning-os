"use client";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: string;
}

export default function Input({ label, error, icon, className = "", ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-surface-300">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">{icon}</span>}
        <input
          className={`w-full rounded-xl border bg-surface-900/50 px-4 py-2.5 text-sm text-surface-100 placeholder-surface-500 transition-all
            ${icon ? "pl-10" : ""}
            ${error ? "border-red-500" : "border-surface-700 focus:border-brand-500"}
            focus:outline-none focus:ring-1 focus:ring-brand-500/50 ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
