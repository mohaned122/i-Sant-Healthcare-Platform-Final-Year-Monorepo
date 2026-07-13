package com.pfe.servicePhota.controllers;

import com.pfe.servicePhota.entitee.publicite;
import com.pfe.servicePhota.service.interfaces.PubliciteInt;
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
@RequestMapping("api/v1/pub")
public class PubliciteControlleur {
    final PubliciteInt service;
    final String FOLDER_PATH="C:/Users/user/OneDrive/Bureau/fileSystem/publicite/";

    @PostMapping("upload")
    public String uploadAll(@RequestParam MultipartFile file, String email) throws IOException {
        String filePath = FOLDER_PATH+file.getOriginalFilename();
        publicite photo = publicite.builder().pubMail(email).filePath(filePath).type(file.getContentType()).name(file.getName()).build();
        publicite savedPhoto = service.savePhoto(photo);
        file.transferTo(new File(filePath));
        if (photo != null) {
            return "file uploaded successfully : " + filePath;
        }
        return null;
    }

    @GetMapping("fileSystem/{email}")
    public ResponseEntity<?> imageFileSystem(@PathVariable String email) throws IOException {
        publicite fileData = service.getPhotoByMail(email);
        String filePath=fileData.getFilePath();
        byte[] imageData = Files.readAllBytes(new File(filePath).toPath());
        return ResponseEntity.status(HttpStatus.OK)
                .contentType(MediaType.valueOf("image/png"))
                .body(imageData);

    }

    @DeleteMapping("deleting/{mail}")
    public void deletebyId(@PathVariable String mail) {
        service.deletePhoto(mail);
    }
}
