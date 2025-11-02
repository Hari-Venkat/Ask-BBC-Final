import BbcLogo from "@/components/icons/bbc-logo";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface HeaderProps {
  isChildSafe: boolean;
  onChildSafeChange: (checked: boolean) => void;
}

export function Header({ isChildSafe, onChildSafeChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex items-center gap-3">
          <h1 className="font-headline text-2xl font-semibold tracking-tight">
            Ask
          </h1>
          <BbcLogo className="h-6 w-auto" />
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Switch
            id="child-safe-mode"
            checked={isChildSafe}
            onCheckedChange={onChildSafeChange}
          />
          <Label htmlFor="child-safe-mode" className="text-sm font-medium">
            Child Safe Mode
          </Label>
        </div>
      </div>
    </header>
  );
}
