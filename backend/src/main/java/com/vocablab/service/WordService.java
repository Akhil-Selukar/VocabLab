package com.vocablab.service;

import com.vocablab.model.Word;
import com.vocablab.repository.WordRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class WordService {

    private final WordRepository wordRepository;

    @Value("${vocablab.uploads.base-dir}")
    private String uploadsBaseDir;

    public WordService(WordRepository wordRepository) {
        this.wordRepository = wordRepository;
    }

    public List<Word> listWords(String languageId) {
        if (languageId != null && !languageId.isBlank()) {
            return wordRepository.findByLanguageIdOrderByCreatedAtDesc(languageId);
        }
        return wordRepository.findAllByOrderByCreatedAtDesc();
    }

    public Word createWord(String languageId, String nativeWord, String article,
                           String translation, MultipartFile imageFile) throws IOException {
        ensureDirectories();

        String imageExt = getExtension(imageFile.getOriginalFilename(), ".jpg");
        String imageFilename = UUID.randomUUID() + imageExt;
        Path imagePath = Paths.get(uploadsBaseDir, "images", imageFilename);
        imageFile.transferTo(imagePath.toAbsolutePath());

        Word word = new Word();
        word.setId(UUID.randomUUID().toString());
        word.setLanguageId(languageId);
        word.setNativeWord(nativeWord.trim());
        word.setArticle(article != null ? article.trim() : "");
        word.setTranslation(translation.trim());
        word.setImageFilename(imageFilename);
        word.setCreatedAt(Instant.now().toString());

        return wordRepository.save(word);
    }

    public Word updateWordNotes(String id, String notes) {
        Word word = wordRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Word not found"));

        if (notes != null) word.setNotes(notes);

        return wordRepository.save(word);
    }

    public Word addAudio(String id, MultipartFile audioFile) throws IOException {
        ensureDirectories();

        Word word = wordRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Word not found"));

        if (word.getAudioFilename() != null) {
            deleteFile(Paths.get(uploadsBaseDir, "audio", word.getAudioFilename()));
        }

        String audioExt = getExtension(audioFile.getOriginalFilename(), ".webm");
        String audioFilename = UUID.randomUUID() + audioExt;
        Path audioPath = Paths.get(uploadsBaseDir, "audio", audioFilename);
        audioFile.transferTo(audioPath.toAbsolutePath());

        word.setAudioFilename(audioFilename);
        return wordRepository.save(word);
    }

    public void deleteWord(String id) {
        Word word = wordRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Word not found"));

        deleteFile(Paths.get(uploadsBaseDir, "images", word.getImageFilename()));
        if (word.getAudioFilename() != null) {
            deleteFile(Paths.get(uploadsBaseDir, "audio", word.getAudioFilename()));
        }
        wordRepository.delete(word);
    }

    private void ensureDirectories() throws IOException {
        Files.createDirectories(Paths.get(uploadsBaseDir, "images"));
        Files.createDirectories(Paths.get(uploadsBaseDir, "audio"));
    }

    private void deleteFile(Path path) {
        try {
            Files.deleteIfExists(path);
        } catch (IOException ignored) {}
    }

    private String getExtension(String filename, String fallback) {
        if (filename == null || !filename.contains(".")) return fallback;
        String ext = filename.substring(filename.lastIndexOf('.')).toLowerCase();
        return ext.isBlank() ? fallback : ext;
    }
}
