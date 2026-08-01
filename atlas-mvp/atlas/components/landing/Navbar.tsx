import Link from "next/link";
import { FileStack } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white">
            <FileStack size={16} />
          </span>
          Atlas
        </Link>
        <Link href="/criar">
          <Button size="sm">Criar orçamento</Button>
        </Link>
      </div>
    </header>
  );
}
