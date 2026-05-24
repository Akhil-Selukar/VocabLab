package com.vocablab.repository;

import com.vocablab.model.Word;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WordRepository extends MongoRepository<Word, String> {
    List<Word> findByLanguageIdOrderByCreatedAtDesc(String languageId);
    List<Word> findAllByOrderByCreatedAtDesc();
    List<Word> findByLanguageId(String languageId);
}
