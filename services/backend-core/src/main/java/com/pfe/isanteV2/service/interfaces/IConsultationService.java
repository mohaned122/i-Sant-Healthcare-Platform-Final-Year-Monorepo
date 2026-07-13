package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.RendezVous;

public interface IConsultationService {
    Consultation getByRendezVous(long id);
    Consultation addConsultation(Consultation consultation);
    Consultation addbyEmail(long id);
}
