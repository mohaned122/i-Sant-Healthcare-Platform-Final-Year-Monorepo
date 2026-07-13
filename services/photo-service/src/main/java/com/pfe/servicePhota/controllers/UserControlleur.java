package com.pfe.servicePhota.controllers;

import com.pfe.servicePhota.entitee.Users;
import com.pfe.servicePhota.service.interfaces.UserInt;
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
import java.util.UUID;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/user")
@CrossOrigin
public class UserControlleur {
    final UserInt service;
    final String FOLDER_PATH="C:/Users/user/OneDrive/Bureau/fileSystem/user/";

    @PostMapping("upload")
    public String uploadAll(@RequestParam String email,@RequestParam MultipartFile file) throws IOException {
        // Generate a unique file name
        String originalFilename = file.getOriginalFilename();
        String extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        String newFileName = UUID.randomUUID().toString() + extension;

        // Construct the file path with the new file name
        String filePath = FOLDER_PATH + newFileName;

        // Save the file
        Users photo = Users.builder()
                .email(email)
                .filePath(filePath)
                .type(file.getContentType())
                .name(file.getName())
                .build();
        Users savedPhoto = service.savePhoto(photo);
        file.transferTo(new File(filePath));

        if (photo != null) {
            return "File uploaded successfully: " + filePath;
        }
        return null;
    }

    @GetMapping("fileSystem/{email}")
    public ResponseEntity<?> imageFileSystem(@PathVariable String email) throws IOException {
        Users fileData = service.getPhotoByMail(email);
        String filePath=fileData.getFilePath();
        byte[] imageData = Files.readAllBytes(new File(filePath).toPath());
        return ResponseEntity.status(HttpStatus.OK)
                .contentType(MediaType.valueOf("image/png"))
                .body(imageData);

    }

    @DeleteMapping("deleting/{mail}")
    public void deletebyId(@PathVariable String mail) {
        service.deletePhotoByMail(mail);
    }
}
