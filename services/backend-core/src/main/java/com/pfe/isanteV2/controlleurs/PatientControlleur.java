package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.service.interfaces.IPatientService;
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
@RequestMapping("api/v1/patient")
@CrossOrigin
@Tag(name = "Gestion des patient",description = "les apis pour gérer tout les patient")
public class PatientControlleur {
    final IPatientService iPatientService;
    @GetMapping("getById/{id}")
    public ResponseEntity<Patient> getPatient(@PathVariable long id) {
        Patient patient = iPatientService.getById(id);
        if (patient == null) {
            System.out.println("nothing here");
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(patient);
    }

    @GetMapping("get/{email}")
    public ResponseEntity<Patient> getPatientByEmail(@PathVariable String email) {
        Patient patient = iPatientService.getByMail(email);
        if (patient == null) {
            System.out.println("nothing here");
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(patient);
    }

    @GetMapping("counting")
    public List<Integer> nbPatient() {
        return iPatientService.nbPatient();
    }

    @PostMapping("creat")
    public ResponseEntity<Patient> createPatient(@RequestBody Patient patient) {
        Patient savedPatient = iPatientService.addPatient(patient);
        return ResponseEntity.ok(savedPatient);
    }

    @PutMapping("update")
    public ResponseEntity<Patient> updatePatient(@RequestBody Patient patient) {
        Patient updatedPatient = iPatientService.updatePatient(patient);
        return ResponseEntity.ok(updatedPatient);
    }

    @DeleteMapping("delete/{email}")
    public ResponseEntity<Void> deletePatientByEmail(@PathVariable String email) {
        iPatientService.deleteByMail(email);
        return ResponseEntity.noContent().build();
    }
}
