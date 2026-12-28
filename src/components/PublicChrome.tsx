"use client";
import { usePathname } from "next/navigation";
import AdminEditFab from "./AdminEditFab";

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  return (
    <>
      {children}
      <AdminEditFab />
    </>
  );
}
