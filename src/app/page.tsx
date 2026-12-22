import { Suspense } from "react";
import { ArchitectureStudioApp } from "@/components/ArchitectureStudioApp";

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <ArchitectureStudioApp />
    </Suspense>
  );
}
