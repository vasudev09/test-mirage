import { AlertCircle, CircleCheck, X, CircleX } from "lucide-react";
import toast from "react-hot-toast";

export default function Toast({
  title,
  description,
  toastId,
}: {
  title: "success" | "error" | "info" | string;
  description: string;
  toastId?: string;
}) {
  return (
    <div className="flex flex-col gap-2 p-4 rounded-lg bg-background text-foreground">
      <div className="flex items-center gap-2">
        <div className="p-0.5 rounded-full bg-foreground text-background">
          {title === "success" ? (
            <CircleCheck size={16} />
          ) : title === "error" ? (
            <CircleX size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
        </div>
        <div className="text-sm font-medium">{title}</div>
        <button className="ml-auto" onClick={() => toast.remove(toastId)}>
          <X size={16} />
        </button>
      </div>
      <div className="text-sm">{description}</div>
    </div>
  );
}
