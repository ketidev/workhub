
"use client";

import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useEffect } from "react";

type ToastType = "success" | "error" | "info";

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const toastStyles = {
  success: {
    icon: CheckCircle2,
    container: "border-green-200 bg-green-50",
    iconColor: "text-green-600",
  },
  error: {
    icon: XCircle,
    container: "border-red-200 bg-red-50",
    iconColor: "text-red-600",
  },
  info: {
    icon: Info,
    container: "border-blue-200 bg-blue-50",
    iconColor: "text-blue-600",
  },
};

export default function Toast({
  message,
  type,
  onClose,
}: ToastProps) {
  const style = toastStyles[type];
  const Icon = style.icon;

  useEffect(() => {
    const timeout = setTimeout(onClose, 4000);

    return () => clearTimeout(timeout);
  }, [onClose]);

  return (
    <div
      role="alert"
      className={`fixed right-5 top-5 z-[100] flex w-[calc(100%-40px)] max-w-sm items-center gap-3 rounded-xl border p-4 shadow-lg ${style.container}`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${style.iconColor}`} />

      <p className="flex-1 text-sm font-medium text-gray-800">
        {message}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="rounded-md p-1 text-gray-500 transition hover:bg-black/5 hover:text-gray-800"
      >
        <X size={16} />
      </button>
    </div>
  );
}
