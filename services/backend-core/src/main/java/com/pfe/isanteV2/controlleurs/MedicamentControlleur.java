package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Medicament;
import com.pfe.isanteV2.service.interfaces.IMedicamentService;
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
@RequestMapping("api/v1/Medicament")
@Tag(name = "Gestion des medicament",description = "les apis pour gérer tout les medicament")
@CrossOrigin
public class MedicamentControlleur {
    final IMedicamentService medicamentService;

    @GetMapping("getting")
    public ResponseEntity<Iterable<Medicament>> getAllMedicaments() {
        Iterable<Medicament> medicaments = medicamentService.getAll();
        return ResponseEntity.ok(medicaments);
    }

    @PostMapping("add")
    public ResponseEntity<Medicament> addMedicament(@RequestBody Medicament medicament) {
        Medicament addedMedicament = medicamentService.addMedicament(medicament);
        return ResponseEntity.ok(addedMedicament);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMedicament(@PathVariable long id) {
        medicamentService.deleteMedicament(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/names")
    public List<String> getMedicamentNames() {
        return medicamentService.getAllMedicamentNames();
    }
}
