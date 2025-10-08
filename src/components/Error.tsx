"use client";
import { AlertCircle } from "lucide-react";

interface ErrorProps {
  message?: string;
}

export default function Error({ message }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
      <p className="text-lg text-red-600">
        خطا در دریافت اطلاعات {message ? `: ${message}` : ""}
      </p>
    </div>
  );
}
