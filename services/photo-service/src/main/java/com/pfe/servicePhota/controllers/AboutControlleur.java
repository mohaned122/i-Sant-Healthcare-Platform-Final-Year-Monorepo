package com.pfe.servicePhota.controllers;

import com.pfe.servicePhota.entitee.about;
import com.pfe.servicePhota.service.interfaces.AboutInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/about")
public class AboutControlleur {
    final String FOLDER_PATH="C:/Users/user/OneDrive/Bureau/fileSystem/about/";

    final AboutInt service;

    @PostMapping("upload")
    public String uploadPhoto(@RequestParam("file") MultipartFile file,String sujet) throws IOException {
        String filePath = FOLDER_PATH+file.getOriginalFilename();
        about photo = about.builder().sujet(sujet).filePath(filePath).type(file.getContentType()).build();
        about savedPhoto = service.savePhoto(photo);
        file.transferTo(new File(filePath));
        if (photo != null) {
            return "file uploaded successfully : " + filePath;
        }
        return null;
    }

    @GetMapping("/fileSystem/{fileName}")
    public ResponseEntity<?> downloadImageFromFileSystem(@PathVariable String fileName) throws IOException {
        about fileData = service.getPhotoBySujet(fileName);
        String filePath=fileData.getFilePath();
        byte[] imageData = Files.readAllBytes(new File(filePath).toPath());
        return ResponseEntity.status(HttpStatus.OK)
                .contentType(MediaType.valueOf("image/png"))
                .body(imageData);

    }
}
