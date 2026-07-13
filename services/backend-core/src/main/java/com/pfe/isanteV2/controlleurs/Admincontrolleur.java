package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Users.Admin;
import com.pfe.isanteV2.service.interfaces.IAdminService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/admin")
@Tag(name = "Gestion des Admin",description = "les apis pour gérer tout les admin")
@CrossOrigin
public class Admincontrolleur {
    final IAdminService adminService;
    @GetMapping("get/{mail}")
    public ResponseEntity<Admin> getAdminByMail(@PathVariable String mail) {
        Admin admin = adminService.getByMail(mail);
        if (admin == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(admin);
    }

    @GetMapping("getAll")
    public ResponseEntity<Iterable<Admin>> getAllAdmin() {
        Iterable<Admin> admins = adminService.getAllAdmin();
        if (admins == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(admins);
    }

    @PostMapping("create")
    public ResponseEntity<Admin> createAdmin(@RequestBody Admin admin) {
        Admin savedAdmin = adminService.addAdmin(admin);
        return ResponseEntity.ok(savedAdmin);
    }

    @PutMapping("update")
    public ResponseEntity<Admin> updateAdmin(@RequestBody Admin admin) {
        Admin updatedAdmin = adminService.updateAdmin(admin);
        return ResponseEntity.ok(updatedAdmin);
    }

    @DeleteMapping("delete/{mail}")
    public ResponseEntity<Void> deleteAdminByMail(@PathVariable String mail) {
        adminService.deleteByMail(mail);
        return ResponseEntity.noContent().build();
    }
}
