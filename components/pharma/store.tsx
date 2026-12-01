"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  execute,
  initialState,
  type Command,
  type DemoRole,
  type DemoState,
} from "./model";

type Context = {
  state: DemoState;
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  run: (command: Command) => string | null;
  reset: () => void;
  notice: { error: boolean; key: string } | null;
};
const PharmaContext = createContext<Context | null>(null);
export function PharmaProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initialState);
  const latest = useRef(state);
  const [role, setRole] = useState<DemoRole>("operator");
  const [notice, setNotice] = useState<Context["notice"]>(null);
  function run(command: Command) {
    const result = execute(
      latest.current,
      role,
      command,
      new Date().toISOString(),
    );
    if (!result.ok) {
      setNotice({ error: true, key: result.error });
      return null;
    }
    latest.current = result.state;
    setState(result.state);
    setNotice({ error: false, key: "saved" });
    return result.recordId;
  }
  function reset() {
    const next = initialState();
    latest.current = next;
    setState(next);
    setRole("operator");
    setNotice({ error: false, key: "resetDone" });
  }
  return (
    <PharmaContext.Provider
      value={{ state, role, setRole, run, reset, notice }}
    >
      {children}
    </PharmaContext.Provider>
  );
}
export function usePharmaStore() {
  const value = useContext(PharmaContext);
  if (!value) throw new Error("PharmaProvider is required");
  return value;
}
