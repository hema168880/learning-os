"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  useEffect(() => { router.replace("/dashboard"); }, [router]);
  return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <div className="animate-spin text-2xl mb-4">&#x27F3;</div>
        <p className="text-surface-400">Loading Learning OS...</p>
      </div>
    </div>
  );
}
