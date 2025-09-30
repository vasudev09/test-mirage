import toast from "react-hot-toast";
import Toast from "@/components/common/Toast";

export const showToast = (title: "error" | "success" | "info" | string, description: string) => {
  toast.custom((t) => <Toast title={title} description={description} toastId={t.id} />);
};
