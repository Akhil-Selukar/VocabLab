import { useState } from "react";
import { 
  useListLanguages, 
  useCreateLanguage, 
  useDeleteLanguage,
  getListLanguagesQueryKey,
  Language
} from "@workspace/api-client-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Globe, Plus, Trash2, Pencil } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function SpecialCharsEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      <Input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="e.g. à, â, ç, é, è, ê, ë, î, ï, ô, œ, ù, û, ü, ÿ"
      />
      <p className="text-xs text-muted-foreground">Comma-separated list of characters</p>
      {value.trim() && (
        <div className="flex flex-wrap gap-1 pt-1">
          {value.split(",").map(c => c.trim()).filter(Boolean).map((c, i) => (
            <span key={i} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-sm font-mono">{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { data: languages, isLoading } = useListLanguages();
  const { setSelectedLanguage } = useLanguage();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createLanguage = useCreateLanguage();
  const deleteLanguage = useDeleteLanguage();

  // Add language dialog
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addName, setAddName] = useState("");
  const [addNativeName, setAddNativeName] = useState("");
  const [addChars, setAddChars] = useState("");

  // Edit language dialog
  const [editLang, setEditLang] = useState<Language | null>(null);
  const [editName, setEditName] = useState("");
  const [editNativeName, setEditNativeName] = useState("");
  const [editChars, setEditChars] = useState("");
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const handleSelect = (lang: Language) => {
    setSelectedLanguage(lang);
    setLocation("/library");
  };

  const handleAddLanguage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addName.trim()) return;

    const specialCharacters = addChars
      .split(",")
      .map(c => c.trim())
      .filter(c => c.length > 0);

    createLanguage.mutate(
      { data: { name: addName, nativeName: addNativeName || undefined, specialCharacters } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListLanguagesQueryKey() });
          setIsAddOpen(false);
          setAddName(""); setAddNativeName(""); setAddChars("");
          toast({ title: "Language added", description: `${addName} has been added.` });
        },
        onError: () => {
          toast({ variant: "destructive", title: "Error", description: "Failed to add language." });
        }
      }
    );
  };

  const openEdit = (e: React.MouseEvent, lang: Language) => {
    e.stopPropagation();
    setEditLang(lang);
    setEditName(lang.name);
    setEditNativeName(lang.nativeName ?? "");
    setEditChars(lang.specialCharacters.join(", "));
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editLang || !editName.trim()) return;
    setIsSavingEdit(true);
    try {
      const specialCharacters = editChars
        .split(",")
        .map(c => c.trim())
        .filter(c => c.length > 0);
      const res = await fetch(`/api/languages/${editLang.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName, nativeName: editNativeName || undefined, specialCharacters }),
      });
      if (!res.ok) throw new Error("Failed to update");
      await queryClient.invalidateQueries({ queryKey: getListLanguagesQueryKey() });
      setEditLang(null);
      toast({ title: "Language updated" });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Failed to update language." });
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this language and all its words?")) return;
    deleteLanguage.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListLanguagesQueryKey() });
          toast({ title: "Language deleted" });
        }
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 py-8">
        <h1 className="text-5xl font-serif font-bold text-primary">
          <span className="text-accent">Vöcab</span>Lab
        </h1>
        <p className="text-xl text-muted-foreground">Choose a language to begin your practice</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <Card key={i} className="h-32 animate-pulse bg-secondary/50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {languages?.map(lang => (
            <Card
              key={lang.id}
              className="cursor-pointer hover:border-accent transition-colors group relative overflow-hidden"
              onClick={() => handleSelect(lang)}
            >
              <CardHeader className="pr-20">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Globe className="w-6 h-6 text-accent shrink-0" />
                  {lang.name}
                </CardTitle>
                {lang.nativeName && (
                  <CardDescription className="text-lg italic">{lang.nativeName}</CardDescription>
                )}
                {lang.specialCharacters.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {lang.specialCharacters.slice(0, 8).map((c, i) => (
                      <span key={i} className="px-1.5 py-0.5 bg-secondary text-secondary-foreground rounded text-xs font-mono">{c}</span>
                    ))}
                    {lang.specialCharacters.length > 8 && (
                      <span className="text-xs text-muted-foreground">+{lang.specialCharacters.length - 8}</span>
                    )}
                  </div>
                )}
              </CardHeader>

              <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => openEdit(e, lang)}
                  title="Edit language"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => handleDelete(e, lang.id)}
                  title="Delete language"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </Card>
          ))}

          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer border-dashed border-2 hover:border-accent hover:bg-accent/5 transition-colors flex flex-col items-center justify-center h-full min-h-[8rem]">
                <Plus className="w-8 h-8 text-muted-foreground mb-2" />
                <span className="font-medium text-muted-foreground">Add Language</span>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add a New Language</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddLanguage} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="add-name">Language Name</Label>
                  <Input id="add-name" value={addName} onChange={e => setAddName(e.target.value)} placeholder="e.g. French" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-native">Native Name (Optional)</Label>
                  <Input id="add-native" value={addNativeName} onChange={e => setAddNativeName(e.target.value)} placeholder="e.g. Français" />
                </div>
                <div className="space-y-2">
                  <Label>Special Characters</Label>
                  <SpecialCharsEditor value={addChars} onChange={setAddChars} />
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-accent text-accent-foreground" disabled={createLanguage.isPending}>
                    {createLanguage.isPending ? "Adding..." : "Add Language"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* Edit Language Dialog */}
      <Dialog open={!!editLang} onOpenChange={(open) => { if (!open) setEditLang(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Language</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveEdit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Language Name</Label>
              <Input id="edit-name" value={editName} onChange={e => setEditName(e.target.value)} placeholder="e.g. French" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-native">Native Name (Optional)</Label>
              <Input id="edit-native" value={editNativeName} onChange={e => setEditNativeName(e.target.value)} placeholder="e.g. Français" />
            </div>
            <div className="space-y-2">
              <Label>Special Characters</Label>
              <SpecialCharsEditor value={editChars} onChange={setEditChars} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditLang(null)}>Cancel</Button>
              <Button type="submit" className="bg-accent text-accent-foreground" disabled={isSavingEdit}>
                {isSavingEdit ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
