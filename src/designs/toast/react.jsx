import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { toaster } from "./toast.js";
import "./toast.css";

const Toasts = createContext(() => {});

/** Put it round your app once. The toasts sit at the bottom, in the middle. */
export function ToastProvider({ children, stay = 5000 }) {
  const root = useRef(null);
  const running = useRef(null);
  useEffect(() => (running.current = toaster(root.current, { stay })), [stay]);
  const show = useCallback((words) => running.current?.show(words), []);
  return (
    <Toasts.Provider value={show}>
      {children}
      <div ref={root} className="dh-toaster" style={{ position: "fixed", bottom: "1.5em", left: "50%", translate: "-50% 0", zIndex: 10 }}>
        <ol aria-live="polite" />
      </div>
    </Toasts.Provider>
  );
}

/** const toast = useToast();
 *  toast({ title: "Invoice sent", note: "Halden Studio", tone: "good", action: "Undo", onAction: undo });
 *  Or start it "busy" and change it when the work is done: const sending = toast({ title: "Sending…", tone: "busy" }); sending.become({ title: "Sent", tone: "good" }); */
export const useToast = () => useContext(Toasts);
