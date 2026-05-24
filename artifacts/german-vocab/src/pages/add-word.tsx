import { useState, useRef } from "react";
import { useLocation, Redirect } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { Upload, ArrowLeft, Mic, Square, RotateCcw } from "lucide-react";
import { getListWordsQueryKey } from "@workspace/api-client-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/language-context";
import { SpecialCharsBar } from "@/components/special-chars-bar";

function getSupportedMimeType(): string {
  const types = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/ogg;codecs=opus",
    "audio/ogg",
    "audio/mp4",
  ];
  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) return type;
  }
  return "";
}

export default function AddWord() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { selectedLanguage } = useLanguage();

  if (!selectedLanguage) {
    return <Redirect to="/" />;
  }

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const [nativeWord, setNativeWord] = useState("");
  const [article, setArticle] = useState("");
  const [translation, setTranslation] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioMime, setAudioMime] = useState<string>("audio/webm");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = getSupportedMimeType();
      const options = mimeType ? { mimeType } : {};
      const recorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const effectiveMime = recorder.mimeType || mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: effectiveMime });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(url);
        setAudioMime(effectiveMime);
        stream.getTracks().forEach((t) => t.stop());
      };

      recorder.start();
      setIsRecording(true);
    } catch {
      toast({ variant: "destructive", title: "Microphone Error", description: "Could not access your microphone. Please allow microphone permissions." });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const clearRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioBlob(null);
    setAudioUrl(null);
  };

  const handleInsertChar = (char: string) => {
    if (inputRef.current) {
      const input = inputRef.current;
      const start = input.selectionStart ?? nativeWord.length;
      const end = input.selectionEnd ?? nativeWord.length;
      const newVal = nativeWord.slice(0, start) + char + nativeWord.slice(end);
      setNativeWord(newVal);
      setTimeout(() => {
        input.focus();
        input.setSelectionRange(start + char.length, start + char.length);
      }, 0);
    } else {
      setNativeWord((prev) => prev + char);
    }
  };

  const getFileExtension = (mime: string): string => {
    if (mime.includes("ogg")) return ".ogg";
    if (mime.includes("mp4")) return ".mp4";
    return ".webm";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nativeWord || !translation || !imageFile) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill out the word, translation, and select an image." });
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("languageId", selectedLanguage.id);
      formData.append("nativeWord", nativeWord);
      formData.append("article", article);
      formData.append("translation", translation);
      formData.append("image", imageFile);

      const response = await fetch("/api/words", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Failed to add word");
      const newWord = await response.json();

      if (audioBlob) {
        const ext = getFileExtension(audioMime);
        const audioFormData = new FormData();
        audioFormData.append("audio", audioBlob, `pronunciation${ext}`);
        await fetch(`/api/words/${newWord.id}/audio`, { method: "POST", body: audioFormData });
      }

      await queryClient.invalidateQueries({ queryKey: getListWordsQueryKey({ languageId: selectedLanguage.id }) });
      toast({ title: "Word added", description: "Successfully added to your library." });
      setLocation("/library");
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Could not add the word. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/library")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary">Add Word</h1>
          <p className="text-muted-foreground mt-1">Expand your {selectedLanguage.name} vocabulary</p>
        </div>
      </div>

      <Card className="p-6 border-border/50 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2 col-span-1">
                <Label htmlFor="article">Article (Opt)</Label>
                <Input id="article" value={article} onChange={(e) => setArticle(e.target.value)} placeholder="e.g. der, le" />
              </div>
              <div className="space-y-2 col-span-3">
                <Label htmlFor="nativeWord">Word in {selectedLanguage.name}</Label>
                <Input
                  id="nativeWord"
                  ref={inputRef}
                  value={nativeWord}
                  onChange={(e) => setNativeWord(e.target.value)}
                  placeholder={`Word in ${selectedLanguage.name}`}
                />
                <SpecialCharsBar chars={selectedLanguage.specialCharacters} onInsert={handleInsertChar} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="translation">Translation</Label>
              <Input id="translation" value={translation} onChange={(e) => setTranslation(e.target.value)} placeholder="Meaning in your language" />
            </div>

            <div className="space-y-2">
              <Label>Image</Label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div
                  className="w-32 h-32 shrink-0 rounded-lg border-2 border-dashed border-border/60 bg-secondary/50 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer"
                  onClick={() => document.getElementById("imageUpload")?.click()}
                >
                  {preview ? (
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center text-muted-foreground group-hover:text-primary transition-colors">
                      <Upload className="w-6 h-6 mb-2" />
                      <span className="text-xs font-medium">Upload</span>
                    </div>
                  )}
                  <input id="imageUpload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </div>
                <div className="text-sm text-muted-foreground">
                  Choose an image that clearly represents this word. Good visual associations help with memory retention.
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-border/50">
              <Label>Pronunciation Audio (Optional)</Label>
              <div className="flex items-center gap-3">
                {isRecording ? (
                  <Button type="button" variant="destructive" onClick={stopRecording} className="gap-2">
                    <Square className="w-4 h-4" /> Stop Recording
                  </Button>
                ) : (
                  <Button type="button" variant="secondary" onClick={startRecording} className="gap-2" disabled={!!audioBlob}>
                    <Mic className="w-4 h-4" /> {audioBlob ? "Recorded" : "Record Pronunciation"}
                  </Button>
                )}
                {audioBlob && !isRecording && (
                  <Button type="button" variant="ghost" size="icon" onClick={clearRecording} title="Re-record">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {audioUrl && !isRecording && (
                <div className="space-y-1">
                  <audio controls src={audioUrl} className="w-full h-10" />
                  <p className="text-xs text-muted-foreground">Preview your recorded pronunciation above.</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
            <Button type="button" variant="outline" onClick={() => setLocation("/library")}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting} className="bg-accent text-accent-foreground hover:bg-accent/90 min-w-[120px]">
              {isSubmitting ? "Adding..." : "Save Word"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
