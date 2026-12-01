import type { ReactNode } from "react";
import { PharmaProvider } from "@/components/pharma/store";
export default function Layout({ children }: { children: ReactNode }) {
  return <PharmaProvider>{children}</PharmaProvider>;
}
