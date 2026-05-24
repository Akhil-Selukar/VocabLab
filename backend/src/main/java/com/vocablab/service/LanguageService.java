package com.vocablab.service;

import com.vocablab.model.Language;
import com.vocablab.model.Word;
import com.vocablab.repository.LanguageRepository;
import com.vocablab.repository.WordRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class LanguageService {

    private final LanguageRepository languageRepository;
    private final WordRepository wordRepository;

    @Value("${vocablab.uploads.base-dir}")
    private String uploadsBaseDir;

    public LanguageService(LanguageRepository languageRepository, WordRepository wordRepository) {
        this.languageRepository = languageRepository;
        this.wordRepository = wordRepository;
    }

    public List<Language> listLanguages() {
        return languageRepository.findAll();
    }

    public Language createLanguage(String name, String nativeName, List<String> specialCharacters) {
        Language lang = new Language();
        lang.setId(UUID.randomUUID().toString());
        lang.setName(name.trim());
        lang.setNativeName(nativeName != null && !nativeName.isBlank() ? nativeName.trim() : null);
        lang.setSpecialCharacters(specialCharacters);
        lang.setCreatedAt(Instant.now().toString());
        return languageRepository.save(lang);
    }

    public Language updateLanguage(String id, String name, String nativeName, List<String> specialCharacters) {
        Language lang = languageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Language not found"));

        if (name != null) lang.setName(name.trim());
        if (nativeName != null) lang.setNativeName(nativeName.isBlank() ? null : nativeName.trim());
        if (specialCharacters != null) lang.setSpecialCharacters(specialCharacters);

        return languageRepository.save(lang);
    }

    public void deleteLanguage(String id) {
        Language lang = languageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Language not found"));

        List<Word> words = wordRepository.findByLanguageId(id);
        for (Word word : words) {
            deleteFile(Paths.get(uploadsBaseDir, "images", word.getImageFilename()));
            if (word.getAudioFilename() != null) {
                deleteFile(Paths.get(uploadsBaseDir, "audio", word.getAudioFilename()));
            }
        }
        wordRepository.deleteAll(words);
        languageRepository.delete(lang);
    }

    private void deleteFile(Path path) {
        try {
            Files.deleteIfExists(path);
        } catch (IOException ignored) {}
    }
}
