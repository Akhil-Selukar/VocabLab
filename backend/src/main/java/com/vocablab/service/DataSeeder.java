package com.vocablab.service;

import com.vocablab.model.Language;
import com.vocablab.repository.LanguageRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;

@Component
public class DataSeeder implements ApplicationRunner {

    private final LanguageRepository languageRepository;

    public DataSeeder(LanguageRepository languageRepository) {
        this.languageRepository = languageRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (languageRepository.count() == 0) {
            Language german = new Language(
                    "german",
                    "German",
                    "Deutsch",
                    List.of("ä", "ö", "ü", "Ä", "Ö", "Ü", "ß"),
                    Instant.now().toString()
            );
            languageRepository.save(german);
        }
    }
}
