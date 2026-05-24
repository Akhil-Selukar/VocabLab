package com.vocablab.controller;

import com.vocablab.model.Word;
import com.vocablab.service.WordService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
public class WordController {

    private final WordService wordService;

    public WordController(WordService wordService) {
        this.wordService = wordService;
    }

    @GetMapping("/words")
    public List<Word> listWords(@RequestParam(required = false) String languageId) {
        return wordService.listWords(languageId);
    }

    @PostMapping("/words")
    public ResponseEntity<?> createWord(
            @RequestParam(required = false) String languageId,
            @RequestParam(required = false) String nativeWord,
            @RequestParam(required = false) String article,
            @RequestParam(required = false) String translation,
            @RequestPart(value = "image", required = false) MultipartFile image) {

        if (languageId == null || languageId.isBlank()
                || nativeWord == null || nativeWord.isBlank()
                || translation == null || translation.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Missing required fields: languageId, nativeWord, translation"));
        }

        if (image == null || image.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Image file is required"));
        }

        try {
            Word created = wordService.createWord(languageId, nativeWord, article, translation, image);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to save image: " + e.getMessage()));
        }
    }

    @PatchMapping("/words/{id}")
    public ResponseEntity<?> updateWord(@PathVariable String id,
                                        @RequestBody Map<String, Object> body) {
        String notes = body.containsKey("notes") ? (String) body.get("notes") : null;
        Word updated = wordService.updateWordNotes(id, notes);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/words/{id}/audio")
    public ResponseEntity<?> addAudio(@PathVariable String id,
                                      @RequestPart(value = "audio", required = false) MultipartFile audio) {
        if (audio == null || audio.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Audio file is required"));
        }

        try {
            Word updated = wordService.addAudio(id, audio);
            return ResponseEntity.ok(updated);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to save audio: " + e.getMessage()));
        }
    }

    @DeleteMapping("/words/{id}")
    public ResponseEntity<Void> deleteWord(@PathVariable String id) {
        wordService.deleteWord(id);
        return ResponseEntity.noContent().build();
    }
}
