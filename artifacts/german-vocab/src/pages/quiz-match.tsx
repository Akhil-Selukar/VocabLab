import { useState, useEffect } from "react";
import { Link, Redirect } from "wouter";
import { useListWords, getListWordsQueryKey } from "@workspace/api-client-react";
import { BookX, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";

import { Button } from "@/components/ui/button";

export default function QuizMatch() {
  const { selectedLanguage } = useLanguage();

  if (!selectedLanguage) {
    return <Redirect to="/" />;
  }

  const { data: words, isLoading } = useListWords(
    { languageId: selectedLanguage.id },
    { query: { queryKey: getListWordsQueryKey({ languageId: selectedLanguage.id }) } }
  );
  
  const PAIRS_COUNT = 6;

  const [pairs, setPairs] = useState<{ id: string; native: string; translation: string }[]>([]);
  const [nativeColumn, setNativeColumn] = useState<{ id: string; text: string }[]>([]);
  const [translationColumn, setTranslationColumn] = useState<{ id: string; text: string }[]>([]);
  
  const [selectedNative, setSelectedNative] = useState<string | null>(null);
  const [selectedTranslation, setSelectedTranslation] = useState<string | null>(null);
  
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<[string, string] | null>(null);
  
  const setupGame = () => {
    if (!words || words.length < 2) return;
    
    const shuffledAll = [...words].sort(() => Math.random() - 0.5);
    const selected = shuffledAll.slice(0, Math.min(PAIRS_COUNT, words.length));
    
    const newPairs = selected.map(w => ({
      id: w.id,
      native: w.article ? `${w.article} ${w.nativeWord}` : w.nativeWord,
      translation: w.translation
    }));
    
    setPairs(newPairs);
    
    setNativeColumn(
      [...newPairs].map(p => ({ id: p.id, text: p.native })).sort(() => Math.random() - 0.5)
    );
    
    setTranslationColumn(
      [...newPairs].map(p => ({ id: p.id, text: p.translation })).sort(() => Math.random() - 0.5)
    );
    
    setMatchedPairs([]);
    setSelectedNative(null);
    setSelectedTranslation(null);
    setWrongPair(null);
  };

  useEffect(() => {
    if (words && words.length >= 2) {
      setupGame();
    }
  }, [words]);

  useEffect(() => {
    if (selectedNative && selectedTranslation) {
      if (selectedNative === selectedTranslation) {
        setMatchedPairs(prev => [...prev, selectedNative]);
        setSelectedNative(null);
        setSelectedTranslation(null);
      } else {
        setWrongPair([selectedNative, selectedTranslation]);
        setTimeout(() => {
          setSelectedNative(null);
          setSelectedTranslation(null);
          setWrongPair(null);
        }, 800);
      }
    }
  }, [selectedNative, selectedTranslation]);

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Loading game...</div>;
  }

  if (!words || words.length < 2) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6 max-w-md mx-auto">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center text-muted-foreground mb-4">
          <BookX className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-serif font-bold text-primary">Not enough words</h2>
          <p className="text-muted-foreground">
            You need at least 2 words in your library to play the matching game.
          </p>
        </div>
        <Button asChild size="lg" className="bg-accent text-accent-foreground">
          <Link href="/add">Add More Words</Link>
        </Button>
      </div>
    );
  }

  const isComplete = pairs.length > 0 && matchedPairs.length === pairs.length;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-serif font-bold text-primary">Matching Game</h1>
        <p className="text-muted-foreground">Match the words to their meaning</p>
      </div>

      {isComplete ? (
        <div className="p-12 text-center border border-border/50 rounded-xl bg-card shadow-sm space-y-6 animate-in zoom-in-95">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-serif font-bold text-primary">Excellent!</h2>
          <p className="text-muted-foreground">You matched all {pairs.length} pairs correctly.</p>
          <Button size="lg" onClick={setupGame} className="gap-2 bg-accent text-accent-foreground mt-4">
            <RefreshCw className="w-4 h-4" />
            Play Again
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          <div className="space-y-3">
            <h3 className="text-center font-serif text-lg font-medium text-muted-foreground mb-4">{selectedLanguage.name}</h3>
            {nativeColumn.map(item => {
              const isMatched = matchedPairs.includes(item.id);
              const isSelected = selectedNative === item.id;
              const isWrong = wrongPair && wrongPair[0] === item.id;

              return (
                <button
                  key={`native-${item.id}`}
                  disabled={isMatched || (selectedNative !== null && !isSelected)}
                  onClick={() => setSelectedNative(item.id)}
                  className={cn(
                    "w-full p-4 rounded-lg border-2 text-center transition-all duration-200",
                    isMatched ? "opacity-0 invisible h-0 p-0 m-0 border-0" : "opacity-100",
                    !isMatched && !isSelected && !isWrong && "border-border/50 bg-card hover:border-accent hover:shadow-sm",
                    isSelected && "border-accent bg-accent/10 text-accent font-medium shadow-sm scale-105",
                    isWrong && "border-destructive bg-destructive/10 text-destructive animate-shake"
                  )}
                >
                  {item.text}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <h3 className="text-center font-serif text-lg font-medium text-muted-foreground mb-4">Meaning</h3>
            {translationColumn.map(item => {
              const isMatched = matchedPairs.includes(item.id);
              const isSelected = selectedTranslation === item.id;
              const isWrong = wrongPair && wrongPair[1] === item.id;

              return (
                <button
                  key={`trans-${item.id}`}
                  disabled={isMatched || (selectedTranslation !== null && !isSelected)}
                  onClick={() => setSelectedTranslation(item.id)}
                  className={cn(
                    "w-full p-4 rounded-lg border-2 text-center transition-all duration-200",
                    isMatched ? "opacity-0 invisible h-0 p-0 m-0 border-0" : "opacity-100",
                    !isMatched && !isSelected && !isWrong && "border-border/50 bg-card hover:border-primary hover:shadow-sm",
                    isSelected && "border-primary bg-primary/10 text-primary font-medium shadow-sm scale-105",
                    isWrong && "border-destructive bg-destructive/10 text-destructive animate-shake"
                  )}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}