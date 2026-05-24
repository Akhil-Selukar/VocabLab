import * as zod from "zod";

/**
 * @summary Health check
 */
export const HealthCheckResponse = zod.object({
  status: zod.string(),
});

/**
 * @summary List all languages
 */
export const ListLanguagesResponseItem = zod.object({
  id: zod.string(),
  name: zod.string().describe("Language name (e.g. German, French)"),
  nativeName: zod
    .string()
    .optional()
    .describe("Language name in its own script (e.g. Deutsch)"),
  specialCharacters: zod
    .array(zod.string())
    .describe("Special characters for this language (e.g. ä, ö, ü, ß)"),
  createdAt: zod.string(),
});
export const ListLanguagesResponse = zod.array(ListLanguagesResponseItem);

/**
 * @summary Create a new language
 */
export const CreateLanguageBody = zod.object({
  name: zod.string(),
  nativeName: zod.string().optional(),
  specialCharacters: zod.array(zod.string()),
});

/**
 * @summary Delete a language and all its words
 */
export const DeleteLanguageParams = zod.object({
  id: zod.coerce.string(),
});

/**
 * @summary List vocabulary words, optionally filtered by language
 */
export const ListWordsQueryParams = zod.object({
  languageId: zod.coerce.string().optional(),
});

export const ListWordsResponseItem = zod.object({
  id: zod.string(),
  languageId: zod.string(),
  nativeWord: zod.string().describe("The word in the target language"),
  article: zod
    .string()
    .describe(
      "Grammatical article or gender marker (optional, e.g. der\/die\/das)",
    ),
  translation: zod.string().describe("Translation in the user's language"),
  imageFilename: zod.string(),
  audioFilename: zod
    .string()
    .optional()
    .describe("Filename of recorded pronunciation audio (optional)"),
  notes: zod
    .string()
    .optional()
    .describe("Personal notes for this word (optional)"),
  createdAt: zod.string(),
});
export const ListWordsResponse = zod.array(ListWordsResponseItem);

/**
 * @summary Update a word's notes
 */
export const UpdateWordParams = zod.object({
  id: zod.coerce.string(),
});

export const UpdateWordBody = zod.object({
  notes: zod.string().optional(),
});

export const UpdateWordResponse = zod.object({
  id: zod.string(),
  languageId: zod.string(),
  nativeWord: zod.string().describe("The word in the target language"),
  article: zod
    .string()
    .describe(
      "Grammatical article or gender marker (optional, e.g. der\/die\/das)",
    ),
  translation: zod.string().describe("Translation in the user's language"),
  imageFilename: zod.string(),
  audioFilename: zod
    .string()
    .optional()
    .describe("Filename of recorded pronunciation audio (optional)"),
  notes: zod
    .string()
    .optional()
    .describe("Personal notes for this word (optional)"),
  createdAt: zod.string(),
});

/**
 * @summary Delete a vocabulary word
 */
export const DeleteWordParams = zod.object({
  id: zod.coerce.string(),
});
