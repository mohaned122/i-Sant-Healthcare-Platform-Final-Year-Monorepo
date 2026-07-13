package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.Facture;
import org.springframework.data.repository.CrudRepository;

public interface FactureRepository extends CrudRepository<Facture,Integer> {
    Facture findByConsultation(Consultation consultation);
}
