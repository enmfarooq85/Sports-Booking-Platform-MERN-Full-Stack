import { Toaster } from "sonner";
import AppRouting from "./routing/routing";

export default function App() {
  return (
    <>
      <AppRouting />
      <Toaster
        position="top-right"
        toastOptions={{ duration: 3000, closeButton: true }}
      />
    </>
  );
}
