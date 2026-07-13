package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.HistoriqueMedical;
import com.pfe.isanteV2.Entities.Users.Patient;
import org.springframework.data.repository.CrudRepository;

public interface HistoriqueRepository extends CrudRepository<HistoriqueMedical,Integer> {
    HistoriqueMedical findByPatient(Patient patient);
}
