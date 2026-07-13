package com.pfe.servicePhota.controllers;

import com.pfe.servicePhota.entitee.medicament;
import com.pfe.servicePhota.service.interfaces.MedicamentInt;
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
@RequestMapping("api/v1/medicament")
public class MedicamentControlleur {
    final MedicamentInt service;
    final String FOLDER_PATH="C:/Users/user/OneDrive/Bureau/fileSystem/medicament/";

    @PostMapping("upload")
    public String uploadAll(@RequestParam MultipartFile file,String codebar,String name) throws IOException {
        String filePath = FOLDER_PATH+file.getOriginalFilename();
        medicament photo = medicament.builder().codebar(codebar).filePath(filePath).type(file.getContentType()).name(name).build();
        medicament savedPhoto = service.savePhoto(photo);
        file.transferTo(new File(filePath));
        if (photo != null) {
            return "file uploaded successfully : " + filePath;
        }
        return null;
    }

    @GetMapping("fileSystem/{name}")
    public ResponseEntity<?> imageFileSystem(@PathVariable String name) throws IOException {
        medicament fileData = service.getPhotoByName(name);
        String filePath=fileData.getFilePath();
        byte[] imageData = Files.readAllBytes(new File(filePath).toPath());
        return ResponseEntity.status(HttpStatus.OK)
                .contentType(MediaType.valueOf("image/png"))
                .body(imageData);

    }

    @DeleteMapping("deleting/{name}")
    public void deletebyId(@PathVariable String name) {
        service.deletePhotoByName(name);
    }
}
