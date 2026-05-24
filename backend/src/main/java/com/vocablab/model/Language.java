package com.vocablab.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "languages")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Language {

    @Id
    private String id;
    private String name;
    private String nativeName;
    private List<String> specialCharacters;
    private String createdAt;

    public Language() {}

    public Language(String id, String name, String nativeName, List<String> specialCharacters, String createdAt) {
        this.id = id;
        this.name = name;
        this.nativeName = nativeName;
        this.specialCharacters = specialCharacters;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getNativeName() { return nativeName; }
    public void setNativeName(String nativeName) { this.nativeName = nativeName; }

    public List<String> getSpecialCharacters() { return specialCharacters; }
    public void setSpecialCharacters(List<String> specialCharacters) { this.specialCharacters = specialCharacters; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
