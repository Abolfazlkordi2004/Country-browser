"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface ErrorProps {
  message?: string;
}

// Error message

export default function Error({ message }: ErrorProps) {
  return (
    <div className="flex justify-center items-center py-20 px-4">
      <Alert
        variant="destructive"
        className="max-w-md border-red-500/50 bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-100"
      >
        <AlertCircle className="h-5 w-5" />
        <AlertTitle className="font-semibold"> Problem! </AlertTitle>
        <AlertDescription className="text-sm leading-relaxed">
          Please try Again
          {message ? `(${message})` : ""}
        </AlertDescription>
      </Alert>
    </div>
  );
}
