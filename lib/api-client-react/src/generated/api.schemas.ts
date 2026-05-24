export interface HealthStatus {
  status: string;
}

export interface Language {
  id: string;
  /** Language name (e.g. German, French) */
  name: string;
  /** Language name in its own script (e.g. Deutsch) */
  nativeName?: string;
  /** Special characters for this language (e.g. ä, ö, ü, ß) */
  specialCharacters: string[];
  createdAt: string;
}

export interface CreateLanguageBody {
  name: string;
  nativeName?: string;
  specialCharacters: string[];
}

export interface Word {
  id: string;
  languageId: string;
  /** The word in the target language */
  nativeWord: string;
  /** Grammatical article or gender marker (optional, e.g. der/die/das) */
  article: string;
  /** Translation in the user's language */
  translation: string;
  imageFilename: string;
  /** Filename of recorded pronunciation audio (optional) */
  audioFilename?: string;
  /** Personal notes for this word (optional) */
  notes?: string;
  createdAt: string;
}

export interface UpdateWordBody {
  notes?: string;
}

export interface ErrorResponse {
  error: string;
}

export type ListWordsParams = {
  languageId?: string;
};
