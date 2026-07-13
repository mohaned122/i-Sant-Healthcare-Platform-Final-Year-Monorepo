package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.PrescriptionConsultation;
import org.springframework.data.repository.CrudRepository;

public interface PrescriptionRepository extends CrudRepository<PrescriptionConsultation,Integer> {
    PrescriptionConsultation findByConsultation(Consultation consultation);

    PrescriptionConsultation findById(long idPrescription);
}
