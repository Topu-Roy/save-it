"use client";

import { BadgeInfo, CheckCircle } from "lucide-react";
import { toast as sonnerToast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

type ToastProps = {
  id: string | number;
  title: string;
  description: string;
  type?: "success" | "error";
  button: {
    label: string;
    onClick: () => void;
  };
};

function Toast(props: ToastProps) {
  const { title, description, button, id, type } = props;

  return (
    <div
      className={cn(
        "border-border bg-background flex w-full items-center rounded-lg border p-4 shadow-lg md:w-[364px]",
        type === "error" ? "bg-destructive text-destructive-foreground" : ""
      )}
    >
      <div className="flex flex-1 items-center">
        <div className="w-full">
          <div className="flex items-center justify-start gap-2">
            {type === "success" ? (
              <CheckCircle size={20} className="text-green-500" />
            ) : type === "error" ? (
              <BadgeInfo size={20} className="text-destructive-foreground" />
            ) : null}
            <p className="text-sm font-medium">{title}</p>
          </div>
          <p className="pt-3 text-sm">{description}</p>
        </div>
      </div>
      <div className="ml-5 shrink-0">
        <Button
          size={"lg"}
          className="h-auto px-4 py-1 text-sm font-medium"
          onClick={() => {
            button.onClick();
            sonnerToast.dismiss(id);
          }}
        >
          {button.label}
        </Button>
      </div>
    </div>
  );
}

export function customToast(toast: Omit<ToastProps, "id">) {
  return sonnerToast.custom(id => (
    <Toast
      id={id}
      title={toast.title}
      description={toast.description}
      type={toast.type}
      button={{
        label: toast.button.label,
        onClick: toast.button.onClick,
      }}
    />
  ));
}
