import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    theme="light"
    className="toaster group"
    toastOptions={{
      classNames: {
        toast:
          "group toast rounded-2xl border border-gray-200 bg-white text-gray-900 shadow-lg",
        description: "group-[.toast]:text-gray-600",
        actionButton: "group-[.toast]:bg-gray-900 group-[.toast]:text-white",
        cancelButton: "group-[.toast]:bg-gray-100 group-[.toast]:text-gray-900",
        closeButton: "group-[.toast]:border-gray-200 group-[.toast]:bg-white group-[.toast]:text-gray-500",
      },
    }}
    {...props}
  />
);

export { Toaster };
