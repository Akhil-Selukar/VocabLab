import { useState, useMemo, useRef } from "react";
import { Link, Redirect } from "wouter";
import { useListWords, getListWordsQueryKey, Word } from "@workspace/api-client-react";
import { CheckCircle2, XCircle, ArrowRight, BookX, Settings2, Play, NotebookPen } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NotesPanel } from "@/components/notes-panel";
import { useToast } from "@/hooks/use-toast";

export default function QuizGerman() {
  const { selectedLanguage } = useLanguage();
  const { toast } = useToast();

  if (!selectedLanguage) {
    return <Redirect to="/" />;
  }

  const { data: words, isLoading } = useListWords(
    { languageId: selectedLanguage.id },
    { query: { queryKey: getListWordsQueryKey({ languageId: selectedLanguage.id }) } }
  );
  
  const [setupMode, setSetupMode] = useState(true);
  const [wordCount, setWordCount] = useState<number | 'all'>('all');
  
  const [quizWords, setQuizWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [hasGuessed, setHasGuessed] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const [score, setScore] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<{word: Word, guess: string}[]>([]);
  
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  const startQuiz = () => {
    if (!words) return;
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const selected = wordCount === 'all' ? shuffled : shuffled.slice(0, Math.min(wordCount, shuffled.length));
    setQuizWords(selected);
    setCurrentIndex(0);
    setScore(0);
    setWrongAnswers([]);
    setSetupMode(false);
    setGuess("");
    setHasGuessed(false);
  };

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Loading quiz...</div>;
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
            You need at least 2 words in your library to take a quiz.
          </p>
        </div>
        <Button asChild size="lg" className="bg-accent text-accent-foreground">
          <Link href="/add">Add More Words</Link>
        </Button>
      </div>
    );
  }

  if (setupMode) {
    const counts = [10, 20, 30, 50, 'all'] as const;
    return (
      <div className="max-w-md mx-auto mt-12 space-y-8 animate-in fade-in">
        <div className="text-center space-y-2">
          <Settings2 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-3xl font-serif font-bold text-primary">Translation Quiz</h1>
          <p className="text-muted-foreground">Translate to your native language</p>
        </div>
        <Card className="p-8 space-y-8 shadow-sm">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-center">How many words?</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {counts.map((c) => {
                const disabled = c !== 'all' && words.length < c;
                return (
                  <Button
                    key={c}
                    variant={wordCount === c ? "default" : "outline"}
                    className={wordCount === c ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}
                    disabled={disabled}
                    onClick={() => setWordCount(c)}
                  >
                    {c === 'all' ? `All (${words.length})` : c}
                  </Button>
                );
              })}
            </div>
          </div>
          <Button
            size="lg"
            className="w-full bg-primary"
            onClick={startQuiz}
            disabled={wordCount !== 'all' && words.length < wordCount}
          >
            Start Quiz
          </Button>
        </Card>
      </div>
    );
  }

  if (currentIndex >= quizWords.length) {
    return (
      <div className="max-w-2xl mx-auto mt-8 space-y-8 animate-in fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-serif font-bold text-primary">Quiz Complete!</h1>
          <p className="text-xl">
            You scored <span className="font-bold text-accent">{score}</span> out of {quizWords.length}
          </p>
        </div>
        
        {wrongAnswers.length > 0 && (
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4 text-destructive">Needs Review</h3>
            <div className="space-y-4">
              {wrongAnswers.map((w, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-secondary/30 rounded-md border border-border/50">
                  <div>
                    <p className="font-medium">{w.word.article ? `${w.word.article} ` : ''}{w.word.nativeWord}</p>
                    <p className="text-sm text-destructive line-through decoration-destructive/50">{w.guess || "(blank)"}</p>
                  </div>
                  <div className="text-right mt-2 sm:mt-0 font-medium text-green-700 dark:text-green-400">
                    {w.word.translation}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
        
        <div className="flex gap-4 justify-center">
          <Button variant="outline" size="lg" onClick={() => setSetupMode(true)}>New Quiz</Button>
          <Button size="lg" className="bg-accent text-accent-foreground" onClick={startQuiz}>Try Again</Button>
        </div>
      </div>
    );
  }

  const currentWord = quizWords[currentIndex];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasGuessed) { handleNext(); return; }
    if (!guess.trim()) return;

    const correctFormat = currentWord.translation.toLowerCase().trim();
    const userFormat = guess.trim().toLowerCase();

    const correct = correctFormat === userFormat;
    setIsCorrect(correct);
    setHasGuessed(true);
    
    if (correct) {
      setScore(s => s + 1);
    } else {
      setWrongAnswers(prev => [...prev, { word: currentWord, guess }]);
    }
  };

  const handleNext = () => {
    setGuess("");
    setHasGuessed(false);
    setIsCorrect(false);
    setCurrentIndex(prev => prev + 1);
  };

  const playAudio = () => {
    if (currentWord.audioFilename) {
      const audio = new Audio(`/api/audio/${currentWord.audioFilename}`);
      audio.play().catch(() => toast({ variant: "destructive", title: "Error", description: "Failed to play audio" }));
    }
  };

  const hasNotes = currentWord.notes && currentWord.notes.trim().length > 0;

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="text-sm font-medium text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
          {currentIndex + 1} / {quizWords.length}
        </div>
        <div className="flex gap-2">
          {currentWord.audioFilename && (
            <Button size="icon" variant="outline" onClick={playAudio} className="h-8 w-8 rounded-full" title="Play pronunciation">
              <Play className="w-4 h-4" />
            </Button>
          )}
          <Button 
            size="icon" 
            variant="outline" 
            onClick={() => setIsNotesOpen(true)} 
            className="h-8 w-8 rounded-full relative"
            title="Notes"
          >
            <NotebookPen className="w-4 h-4" />
            {hasNotes && <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full translate-x-1/3 -translate-y-1/3" />}
          </Button>
        </div>
      </div>

      <Card className="p-8 border-border/50 shadow-sm text-center">
        <div className="py-8">
          {currentWord.article && <span className="text-xl text-accent font-medium italic block mb-2">{currentWord.article}</span>}
          <h2 className="text-5xl font-bold text-primary">{currentWord.nativeWord}</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6 text-left border-t border-border/50 pt-8 mt-4">
          <div className="space-y-2">
            <Label htmlFor="guess" className="text-base">Meaning</Label>
            <Input 
              id="guess"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Translate to your language..."
              disabled={hasGuessed}
              autoComplete="off"
              autoFocus
              className="text-lg py-6"
            />
          </div>

          {hasGuessed && (
            <div className={`p-4 rounded-lg flex items-start gap-3 ${isCorrect ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300'} animate-in slide-in-from-top-2`}>
              {isCorrect ? <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" /> : <XCircle className="w-6 h-6 shrink-0 mt-0.5" />}
              <div>
                <h4 className="font-bold text-lg">{isCorrect ? 'Correct!' : 'Incorrect'}</h4>
                {!isCorrect && (
                  <p className="opacity-90">
                    The correct answer is: <strong className="font-bold">{currentWord.translation}</strong>
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            {!hasGuessed ? (
              <Button type="submit" size="lg" disabled={!guess.trim()} className="w-full sm:w-auto bg-primary text-primary-foreground">
                Check Answer
              </Button>
            ) : (
              <Button type="button" size="lg" onClick={handleNext} className="w-full sm:w-auto gap-2 bg-accent text-accent-foreground hover:bg-accent/90" autoFocus>
                {currentIndex === quizWords.length - 1 ? 'See Results' : 'Next Word'} <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </form>
      </Card>
      
      <NotesPanel 
        wordId={currentWord.id} 
        notes={currentWord.notes} 
        languageId={selectedLanguage.id}
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
      />
    </div>
  );
}