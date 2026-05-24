package com.vocablab.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "words")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Word {

    @Id
    private String id;
    private String languageId;
    private String nativeWord;
    private String article;
    private String translation;
    private String imageFilename;
    private String audioFilename;
    private String notes;
    private String createdAt;

    public Word() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getLanguageId() { return languageId; }
    public void setLanguageId(String languageId) { this.languageId = languageId; }

    public String getNativeWord() { return nativeWord; }
    public void setNativeWord(String nativeWord) { this.nativeWord = nativeWord; }

    public String getArticle() { return article; }
    public void setArticle(String article) { this.article = article; }

    public String getTranslation() { return translation; }
    public void setTranslation(String translation) { this.translation = translation; }

    public String getImageFilename() { return imageFilename; }
    public void setImageFilename(String imageFilename) { this.imageFilename = imageFilename; }

    public String getAudioFilename() { return audioFilename; }
    public void setAudioFilename(String audioFilename) { this.audioFilename = audioFilename; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
