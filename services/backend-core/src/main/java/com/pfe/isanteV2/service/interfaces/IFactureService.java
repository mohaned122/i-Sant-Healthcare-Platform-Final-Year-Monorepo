package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Facture;

public interface IFactureService {
    Facture getByConsultation(long id);
    Facture addFacture(Facture facture);
    Facture addFactureByConsultation(long idConsultation,double monttant);
}
