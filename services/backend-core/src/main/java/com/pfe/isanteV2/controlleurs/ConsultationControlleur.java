package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.service.interfaces.IConsultationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/Consultation")
@CrossOrigin
@Tag(name = "Gestion des Consultation",description = "les apis pour gérer tout les Consultation")
public class ConsultationControlleur {
    final IConsultationService consultationService;

    @PostMapping("add")
    public ResponseEntity<Consultation> addConsultation(@RequestBody Consultation consultation) {
        Consultation savedConsultation = consultationService.addConsultation(consultation);
        return ResponseEntity.ok(savedConsultation);
    }

    @PostMapping("addByRendezVous")
    public long addByMail(@RequestParam long id) {
        //id rendez vous
        Consultation savedConsultation = consultationService.addbyEmail(id);
        return savedConsultation.getId();
    }

    @GetMapping("getConsultation/{idR}")
    public ResponseEntity<Consultation> getByRendezVous(@PathVariable long idR){
        Consultation consultation = consultationService.getByRendezVous(idR);
        return ResponseEntity.ok(consultation);
    }
}
