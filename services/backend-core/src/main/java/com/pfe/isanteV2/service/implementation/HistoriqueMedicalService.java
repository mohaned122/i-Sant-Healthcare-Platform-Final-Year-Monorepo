package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.HistoriqueMedical;
import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.repository.HistoriqueRepository;
import com.pfe.isanteV2.repository.PatientRepository;
import com.pfe.isanteV2.service.interfaces.IHistoriqueMedicalService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class HistoriqueMedicalService implements IHistoriqueMedicalService {
    final HistoriqueRepository repo;
    final PatientRepository patientRepository;
    @Override
    public HistoriqueMedical getByPatient(String email) {
        Patient patient= patientRepository.findByEmail(email);
        return repo.findByPatient(patient);
    }

    @Override
    public HistoriqueMedical addHistorique(HistoriqueMedical historiqueMedical) {
        return repo.save(historiqueMedical);
    }

    @Override
    public HistoriqueMedical updateHistorique(HistoriqueMedical historiqueMedical) {
        return repo.save(historiqueMedical);
    }
}
