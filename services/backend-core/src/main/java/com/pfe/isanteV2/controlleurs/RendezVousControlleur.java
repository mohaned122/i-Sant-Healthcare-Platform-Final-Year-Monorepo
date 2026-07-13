package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.EtatRendez;
import com.pfe.isanteV2.Entities.RendezVous;
import com.pfe.isanteV2.service.interfaces.IRendezVousService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/rendezvous")
@Tag(name = "Gestion des rendez vous",description = "les apis pour gérer tout les rendez vous d'un patient")
@CrossOrigin
public class RendezVousControlleur {
    final IRendezVousService rendezVousService;

    @GetMapping("/byPatientEtat")
    public ResponseEntity<List<RendezVous>> getRendezVousByPatientEtat(@RequestParam String email, @RequestParam EtatRendez etat) {

        List<RendezVous> rendezVousList = rendezVousService.getbyEtatPatient(email, etat);

        if (rendezVousList.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(rendezVousList);
    }

    @GetMapping("getByPatient/{email}")
    public ResponseEntity<List<RendezVous>> getRendezVousByPatientEmail(@PathVariable String email) {
        List<RendezVous> rendezVousList = rendezVousService.getALLByPatientId(email);
        if (rendezVousList.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(rendezVousList);
    }

    @GetMapping("getByStaff/{email}")
    public ResponseEntity<List<RendezVous>> getRendezVousByStaffEmail(@PathVariable String email) {
        List<RendezVous> rendezVousList = rendezVousService.getALLByStaffId(email);
        if (rendezVousList.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(rendezVousList);
    }

    @GetMapping("getById/{id}")
    public ResponseEntity<RendezVous> getRendezVousById(@PathVariable long id) {
        RendezVous rendezVous = rendezVousService.getById(id);
        if (rendezVous == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(rendezVous);
    }

    @GetMapping("getGlobalCount")
    public List GlobalCount() {
        return rendezVousService.rendezCount();
    }

    @GetMapping("getEmailCount/{email}")
    public List GlobalCount(@PathVariable String email) {
        return rendezVousService.rendezCountByEmail(email);
    }

    @PostMapping("creat")
    public ResponseEntity<RendezVous> addRendezVous(@RequestBody RendezVous rendezVous) {
        RendezVous savedRendezVous = rendezVousService.addRendezVous(rendezVous);
        return ResponseEntity.ok(savedRendezVous);
    }

    @PostMapping("creatbyPatientStaff")
    public ResponseEntity<RendezVous> addRendezByPatientStaff(@RequestParam long idPatient,@RequestParam long idStaff,@RequestParam String dateStr) throws ParseException {
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
        Date date = dateFormat.parse(dateStr);
        RendezVous savedRendezVous = rendezVousService.addRendez(idPatient,idStaff,date);
        return ResponseEntity.ok(savedRendezVous);
    }

    @PutMapping("accept")
    public ResponseEntity<RendezVous> updatEtat(@RequestParam long id,@RequestParam long bool){
        return ResponseEntity.ok(rendezVousService.acceptRendez(id,bool));
    }

    @DeleteMapping("delete/{id}")
    public void deleteRendezVous(@PathVariable long id) {
        rendezVousService.AnnulerRendezVous(id);
    }
}
