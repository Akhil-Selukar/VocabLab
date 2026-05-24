import { Button } from "@/components/ui/button";

interface SpecialCharsBarProps {
  chars: string[];
  onInsert: (char: string) => void;
}

export function SpecialCharsBar({ chars, onInsert }: SpecialCharsBarProps) {
  if (!chars || chars.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {chars.map((char, i) => (
        <Button
          key={`${char}-${i}`}
          type="button"
          variant="secondary"
          size="sm"
          className="h-8 min-w-8 px-2 text-sm font-medium"
          onClick={(e) => {
            e.preventDefault();
            onInsert(char);
          }}
          tabIndex={-1}
        >
          {char}
        </Button>
      ))}
    </div>
  );
}
