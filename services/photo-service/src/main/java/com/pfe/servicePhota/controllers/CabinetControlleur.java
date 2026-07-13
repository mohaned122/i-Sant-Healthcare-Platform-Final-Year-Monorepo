package com.pfe.servicePhota.controllers;

import com.pfe.servicePhota.entitee.cabinet;
import com.pfe.servicePhota.service.interfaces.CabinetInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/cabinet")
@CrossOrigin
public class CabinetControlleur {
    final String FOLDER_PATH="C:/Users/user/OneDrive/Bureau/fileSystem/cabinet/cabinet";
    final CabinetInt service;
    List<cabinet> cabinetList;

    @PostMapping("upload")
    public List<cabinet> uploadPhoto(@RequestParam List<MultipartFile> files, String email) throws IOException {
        List<cabinet> cabinetList = new ArrayList<>();
        int i = 1;
        for (MultipartFile file : files) {
            // Generate a unique filename
            String uniqueFileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            String filePath = FOLDER_PATH + uniqueFileName;

            // Create a new Photo object
            cabinet photo = cabinet.builder()
                    .email(email)
                    .numero(i)
                    .name(uniqueFileName) // Storing the unique filename instead of original filename
                    .type(file.getContentType())
                    .filePath(filePath)
                    .build();

            // File transfer
            file.transferTo(new File(filePath));

            // Save the photo and add it to the list of saved photos
            cabinetList.add(photo);
            i++;
        }
        return service.savePhoto(cabinetList);
    }

    @GetMapping("/fileSystem")
    public ResponseEntity<?> downloadImageFromFileSystem(@RequestParam String email,@RequestParam long num) throws IOException {
        cabinet fileData = service.getPhotoByMail(email,num);
        String filePath=fileData.getFilePath();
        byte[] imageData = Files.readAllBytes(new File(filePath).toPath());
        return ResponseEntity.status(HttpStatus.OK)
                .contentType(MediaType.valueOf("image/png"))
                .body(imageData);
    }

    @DeleteMapping("/deleting/{id}")
    public void deleteCabinetsByEmail(@PathVariable long id) {
        service.deletePhotoByid(id);
    }
}
