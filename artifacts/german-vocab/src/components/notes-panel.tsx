import { useState, useEffect } from "react";
import { useUpdateWord, getListWordsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription 
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

interface NotesPanelProps {
  wordId: string;
  notes?: string;
  languageId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function NotesPanel({ wordId, notes = "", languageId, isOpen, onClose }: NotesPanelProps) {
  const [text, setText] = useState(notes);
  const updateWord = useUpdateWord();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setText(notes);
    }
  }, [isOpen, notes]);

  const handleSave = () => {
    updateWord.mutate(
      { id: wordId, data: { notes: text } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListWordsQueryKey({ languageId }) });
          toast({ title: "Notes saved" });
          onClose();
        },
        onError: () => {
          toast({ variant: "destructive", title: "Error", description: "Failed to save notes." });
        }
      }
    );
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="flex flex-col gap-6 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Personal Notes</SheetTitle>
          <SheetDescription>
            Add grammar rules, example sentences, or mnemonics.
          </SheetDescription>
        </SheetHeader>
        
        <div className="flex-1 min-h-0">
          <Textarea 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Write your notes here..."
            className="h-full resize-none min-h-[300px]"
          />
        </div>
        
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} className="gap-2 bg-accent text-accent-foreground">
            <Save className="w-4 h-4" />
            Save Notes
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}