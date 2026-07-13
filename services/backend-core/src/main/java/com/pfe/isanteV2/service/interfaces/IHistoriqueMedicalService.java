package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.HistoriqueMedical;

public interface IHistoriqueMedicalService {
    HistoriqueMedical getByPatient(String email);
    HistoriqueMedical addHistorique(HistoriqueMedical historiqueMedical);
    HistoriqueMedical updateHistorique(HistoriqueMedical historiqueMedical);
}
