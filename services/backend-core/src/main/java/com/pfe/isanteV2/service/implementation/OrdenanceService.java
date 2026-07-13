package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.Medicament;
import com.pfe.isanteV2.Entities.Ordenance;
import com.pfe.isanteV2.Entities.PrescriptionConsultation;
import com.pfe.isanteV2.repository.ConsultationRepository;
import com.pfe.isanteV2.repository.MedicamentRepository;
import com.pfe.isanteV2.repository.OrdenanceRepository;
import com.pfe.isanteV2.repository.PrescriptionRepository;
import com.pfe.isanteV2.service.interfaces.IOrdenanceService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class OrdenanceService implements IOrdenanceService {
    final OrdenanceRepository repo;
    final ConsultationRepository consultationRepository;
    final MedicamentRepository medicamentRepository;

    @Override
    public Ordenance addOrdenance(long idConsultation, List<String> meds) {
        Consultation consultation = consultationRepository.findById(idConsultation);
        List<Medicament> medicaments = new ArrayList<Medicament>();
        for(String med : meds){
            medicaments.add(medicamentRepository.findByName(med));
        }
        Ordenance ordenance = Ordenance.builder().consultation(consultation).date(new Date()).medicamentList(medicaments).build();
        return repo.save(ordenance);
    }

    @Override
    public Ordenance updateOrdennance(Ordenance ordenance) {
        return repo.save(ordenance);
    }

    @Override
    public Ordenance getOrdennance(long idConsultation) {
        Consultation consultation = consultationRepository.findById(idConsultation);
        return repo.findByConsultation(consultation);
    }
}