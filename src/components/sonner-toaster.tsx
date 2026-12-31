import { Toaster as Sonner } from "sonner";

export function SonnerToaster() {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--card)",
          color: "var(--foreground)",
          border: "1px solid var(--border-strong)",
          borderRadius: "4px",
        },
      }}
    />
  );
}
