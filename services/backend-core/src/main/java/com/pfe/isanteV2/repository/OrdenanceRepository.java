package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.Ordenance;
import com.pfe.isanteV2.Entities.PrescriptionConsultation;
import jakarta.transaction.Transactional;
import org.springframework.data.repository.CrudRepository;

public interface OrdenanceRepository extends CrudRepository<Ordenance,Integer> {
    @Transactional
    void deleteById(long id);

    Ordenance findByConsultation(Consultation consultation);
}
