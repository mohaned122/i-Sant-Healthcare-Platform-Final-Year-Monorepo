package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.Facture;
import com.pfe.isanteV2.repository.ConsultationRepository;
import com.pfe.isanteV2.repository.FactureRepository;
import com.pfe.isanteV2.service.interfaces.IFactureService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class FactureService implements IFactureService {
    final FactureRepository repo;
    final ConsultationRepository consultationRepository;
    @Override
    public Facture getByConsultation(long id) {
        Consultation  consultation = consultationRepository.findById(id);
        return repo.findByConsultation(consultation);
    }

    @Override
    public Facture addFacture(Facture facture) {
        return repo.save(facture);
    }

    @Override
    public Facture addFactureByConsultation(long idConsultation, double monttant) {
        Consultation consultation = consultationRepository.findById(idConsultation);
        Facture facture = Facture.builder().etat("payé").consultation(consultation).manttant(monttant).build();
        return repo.save(facture);
    }
}
