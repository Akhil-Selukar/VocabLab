package com.vocablab.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${vocablab.uploads.base-dir}")
    private String uploadsBaseDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String imagesPath = Paths.get(uploadsBaseDir, "images").toAbsolutePath().toString();
        String audioPath  = Paths.get(uploadsBaseDir, "audio").toAbsolutePath().toString();

        registry.addResourceHandler("/images/**")
                .addResourceLocations("file:" + imagesPath + "/");

        registry.addResourceHandler("/audio/**")
                .addResourceLocations("file:" + audioPath + "/");
    }
}
