package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.HistoriqueMedical;
import com.pfe.isanteV2.service.interfaces.IHistoriqueMedicalService;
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
@RequestMapping("api/v1/historique")
@CrossOrigin
@Tag(name = "Gestion des Historique medicale d'un patient",description = "les apis pour gérer tout les histoirie midicale")
public class HistoriqueMedicaleControlleur {
    final IHistoriqueMedicalService historiqueMedicalService;

    @GetMapping("get/{email}")
    public ResponseEntity<HistoriqueMedical> getHistoriqueMedical(@PathVariable String email) {
        HistoriqueMedical historiqueMedical = historiqueMedicalService.getByPatient(email);
        if (historiqueMedical == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(historiqueMedical);
    }

    @PostMapping("add")
    public ResponseEntity<HistoriqueMedical> addHistorique(@RequestBody HistoriqueMedical historiqueMedical) {
        HistoriqueMedical savedHistorique = historiqueMedicalService.addHistorique(historiqueMedical);
        return ResponseEntity.ok(savedHistorique);
    }

    @PutMapping("update")
    public ResponseEntity<HistoriqueMedical> updateHistorique(@RequestBody HistoriqueMedical historiqueMedical) {
        HistoriqueMedical updatedHistorique = historiqueMedicalService.updateHistorique(historiqueMedical);
        return ResponseEntity.ok(updatedHistorique);
    }
}
