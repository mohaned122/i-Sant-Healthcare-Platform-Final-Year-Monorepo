package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.service.interfaces.IUserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/users")
@CrossOrigin
@Tag(name = "Gestion des utilisateurs",description = "les apis pour gérer tout les utilisateurs")
public class UserControlleur {
    final IUserService userService;

    @GetMapping("getAll")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    @GetMapping("getByMail/{email}")
    public ResponseEntity<User> getUserByMail(@PathVariable String email) {
        User users = userService.getByMail(email);
        return ResponseEntity.ok(users);
    }
}
