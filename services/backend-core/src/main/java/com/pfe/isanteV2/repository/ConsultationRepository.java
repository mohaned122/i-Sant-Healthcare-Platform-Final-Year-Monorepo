package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.RendezVous;
import org.springframework.data.repository.CrudRepository;

import java.util.Date;

public interface ConsultationRepository extends CrudRepository<Consultation,Integer> {
    Consultation findByDateConsultation(Date dateConsultation);

    Consultation deleteById(long id);

    Consultation findById(long id);

    Consultation findByRendezVous(RendezVous rendezVous);
}
