package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.PrescriptionConsultation;
import com.pfe.isanteV2.dto.PrescriptionDto;
import com.pfe.isanteV2.service.interfaces.IPrescriptionConsultationService;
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
@RequestMapping("api/v1/Prescription")
@Tag(name = "Gestion des prescription medicale",description = "les apis pour gérer tout les prescription medicale")
@CrossOrigin
public class PrescriptionConsultationControlleur {
    final IPrescriptionConsultationService prescriptionConsultationService;


    @GetMapping("get/{id}")
    public ResponseEntity<PrescriptionConsultation> getPrescriptionConsultation(@PathVariable long id) {
        PrescriptionConsultation consultation = prescriptionConsultationService.getByConsultation(id);
        if (consultation == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(consultation);
    }

    @PostMapping("addByConsultation/{id}")
    public ResponseEntity<PrescriptionConsultation> addByConsultation(@PathVariable long id, @RequestBody PrescriptionDto prescriptionDto) {
        PrescriptionConsultation Presc = prescriptionConsultationService.addPrescriptionByConsultation(id,prescriptionDto);
        if (Presc == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(Presc);
    }

    @PostMapping("add")
    public ResponseEntity<PrescriptionConsultation> createPrescriptionConsultation(@RequestBody PrescriptionConsultation prescriptionConsultation) {
        PrescriptionConsultation savedConsultation = prescriptionConsultationService.addPrescription(prescriptionConsultation);
        return ResponseEntity.ok(savedConsultation);
    }

    @PutMapping("update/{id}")
    public ResponseEntity<PrescriptionConsultation> updatePrescriptionConsultation(@RequestBody PrescriptionConsultation prescriptionConsultation) {
        PrescriptionConsultation updatedConsultation = prescriptionConsultationService.updatePrescription(prescriptionConsultation);
        return ResponseEntity.ok(updatedConsultation);
    }
}
