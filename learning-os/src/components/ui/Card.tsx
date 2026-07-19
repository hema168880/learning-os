"use client";
import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className = "", hover, glass, onClick }: CardProps) {
  return (
    <div className={`rounded-2xl border border-surface-700/50 bg-surface-800/50 p-5 ${hover ? "card-hover cursor-pointer" : ""} ${glass ? "glass" : ""} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}
