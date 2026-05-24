import { useListWords, getListWordsQueryKey, useDeleteWord } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, Redirect } from "wouter";
import { Trash2, Plus, BookX, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";

export default function Library() {
  const { selectedLanguage } = useLanguage();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  if (!selectedLanguage) {
    return <Redirect to="/" />;
  }

  const { data: words, isLoading } = useListWords(
    { languageId: selectedLanguage.id },
    { query: { queryKey: getListWordsQueryKey({ languageId: selectedLanguage.id }) } }
  );
  
  const deleteWord = useDeleteWord();

  const handleDelete = (id: string) => {
    deleteWord.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListWordsQueryKey({ languageId: selectedLanguage.id }) });
        toast({
          title: "Word deleted",
          description: "The vocabulary card has been removed.",
        });
      }
    });
  };

  const playAudio = (filename: string) => {
    const audio = new Audio(`/api/audio/${filename}`);
    audio.play().catch(() => toast({ variant: "destructive", title: "Error", description: "Failed to play audio" }));
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary">Your Library</h1>
          <p className="text-muted-foreground mt-1">Loading your vocabulary...</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden border-border/50">
              <Skeleton className="aspect-square w-full rounded-none" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!words || words.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6 max-w-md mx-auto">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center text-muted-foreground mb-4">
          <BookX className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-serif font-bold text-primary">Your library is empty</h2>
          <p className="text-muted-foreground">
            A language lives when you use it. Start building your personal vocabulary collection today.
          </p>
        </div>
        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/add" className="gap-2">
            <Plus className="w-5 h-5" />
            Add Your First Word
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary">Your Library</h1>
          <p className="text-muted-foreground mt-1">
            {words.length} {words.length === 1 ? 'word' : 'words'} saved
          </p>
        </div>
        <Button asChild className="hidden sm:flex bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/add" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Word
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {words.map((word, index) => (
          <Card 
            key={word.id} 
            className="group overflow-hidden border-border/50 hover:border-accent/30 transition-all duration-300 hover:shadow-md animate-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
          >
            <div className="aspect-square w-full relative overflow-hidden bg-secondary/50">
              <img 
                src={`/api/images/${word.imageFilename}`} 
                alt={word.nativeWord}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                {word.audioFilename ? (
                  <Button 
                    size="icon" 
                    variant="secondary"
                    className="h-8 w-8 rounded-full shadow-lg opacity-90 hover:opacity-100"
                    onClick={() => playAudio(word.audioFilename!)}
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                ) : <div />}
                <Button 
                  size="icon" 
                  variant="destructive" 
                  className="h-8 w-8 rounded-full shadow-lg"
                  onClick={() => handleDelete(word.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="p-5 bg-card">
              <div className="flex items-baseline gap-2 mb-1">
                {word.article && <span className="text-sm font-medium text-accent italic">{word.article}</span>}
                <h3 className="text-xl font-bold text-primary">{word.nativeWord}</h3>
              </div>
              <p className="text-muted-foreground">{word.translation}</p>
              {word.notes && (
                <p className="text-xs text-muted-foreground mt-3 pt-3 border-t line-clamp-2">
                  {word.notes}
                </p>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}