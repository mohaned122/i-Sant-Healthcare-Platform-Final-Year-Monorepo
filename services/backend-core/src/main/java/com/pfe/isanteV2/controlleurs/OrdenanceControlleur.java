package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Ordenance;
import com.pfe.isanteV2.service.interfaces.IOrdenanceService;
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
@RequestMapping("api/v1/Ordenance")
@Tag(name = "Gestion des ordenances",description = "les apis pour gérer tout les ordenances d'un patient")
@CrossOrigin
public class OrdenanceControlleur {
    final IOrdenanceService ordenanceService;
    @PostMapping("add/{idConsultation}")
    public ResponseEntity<Ordenance> addOrdenance(@PathVariable long idConsultation,@RequestBody List<String> meds) {
        Ordenance savedOrdenance = ordenanceService.addOrdenance(idConsultation,meds);
        return ResponseEntity.ok(savedOrdenance);
    }

    @GetMapping("get/{idConsultation}")
    public ResponseEntity<Ordenance> getOrdennance(@PathVariable long idConsultation){
        Ordenance savedOrdenance = ordenanceService.getOrdennance(idConsultation);
        return ResponseEntity.ok(savedOrdenance);
    }
}
