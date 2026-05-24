package com.vocablab.controller;

import com.vocablab.model.Language;
import com.vocablab.service.LanguageService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class LanguageController {

    private final LanguageService languageService;

    public LanguageController(LanguageService languageService) {
        this.languageService = languageService;
    }

    @GetMapping("/languages")
    public List<Language> listLanguages() {
        return languageService.listLanguages();
    }

    @PostMapping("/languages")
    public ResponseEntity<?> createLanguage(@RequestBody Map<String, Object> body) {
        String name = (String) body.get("name");
        String nativeName = (String) body.get("nativeName");

        @SuppressWarnings("unchecked")
        List<String> specialCharacters = (List<String>) body.get("specialCharacters");

        if (name == null || name.isBlank() || specialCharacters == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Missing required fields: name, specialCharacters"));
        }

        Language created = languageService.createLanguage(name, nativeName, specialCharacters);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PatchMapping("/languages/{id}")
    public ResponseEntity<?> updateLanguage(@PathVariable String id,
                                            @RequestBody Map<String, Object> body) {
        String name = (String) body.get("name");
        String nativeName = (String) body.get("nativeName");

        @SuppressWarnings("unchecked")
        List<String> specialCharacters = (List<String>) body.get("specialCharacters");

        Language updated = languageService.updateLanguage(id, name, nativeName, specialCharacters);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/languages/{id}")
    public ResponseEntity<Void> deleteLanguage(@PathVariable String id) {
        languageService.deleteLanguage(id);
        return ResponseEntity.noContent().build();
    }
}
