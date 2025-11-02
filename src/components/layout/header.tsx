import BbcLogo from "@/components/icons/bbc-logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex items-center gap-3">
          <h1 className="font-headline text-2xl font-semibold tracking-tight">
            Ask
          </h1>
          <BbcLogo className="h-6 w-auto" />
        </div>
      </div>
    </header>
  );
}
