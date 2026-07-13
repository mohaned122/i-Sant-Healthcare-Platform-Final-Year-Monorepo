package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Facture;
import com.pfe.isanteV2.service.interfaces.IFactureService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/facture")
@CrossOrigin
@Tag(name = "Gestion des  facture et bordereaux",description = "les apis pour gérer tout les facture")
public class FactureControlleur {
    final IFactureService factureService;

    @GetMapping("get/{id}")
    public ResponseEntity<Facture> getFactureByConsultation(@PathVariable long id) {
        Facture facture = factureService.getByConsultation(id);
        if (facture == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(facture);
    }

    @PostMapping("add")
    public ResponseEntity<Facture> addFacture(@RequestParam long idConsultation,@RequestParam double manttant) {
        Facture savedFacture = factureService.addFactureByConsultation(idConsultation,manttant);
        return ResponseEntity.ok(savedFacture);
    }
}
