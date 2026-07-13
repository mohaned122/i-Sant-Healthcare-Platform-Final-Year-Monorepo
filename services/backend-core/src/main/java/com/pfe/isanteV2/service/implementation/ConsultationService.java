package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.EtatRendez;
import com.pfe.isanteV2.Entities.HistoriqueMedical;
import com.pfe.isanteV2.Entities.RendezVous;
import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.repository.ConsultationRepository;
import com.pfe.isanteV2.repository.HistoriqueRepository;
import com.pfe.isanteV2.repository.PatientRepository;
import com.pfe.isanteV2.repository.RendezRepository;
import com.pfe.isanteV2.service.interfaces.IConsultationService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class ConsultationService implements IConsultationService {
    PatientRepository patientRepository;
    HistoriqueRepository historiqueRepository;
    RendezRepository rendezRepository ;
    ConsultationRepository repo;
    @Override
    public Consultation getByRendezVous(long id) {
        RendezVous rendezVous = rendezRepository.findById(id);
        return repo.findByRendezVous(rendezVous);
    }

    @Override
    public Consultation addConsultation(Consultation consultation) {
        return repo.save(consultation);
    }

    @Override
    public Consultation addbyEmail(long id) {
        //id rendez vous
        RendezVous rendezVous =  rendezRepository.findById(id);
        if(rendezVous.getEtat() != EtatRendez.ACCEPT){
            try {
                throw new Exception("you cann't do this . the appoitement is in waiting or refused");
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        }
        Patient patient= patientRepository.findByEmail(rendezVous.getPatient().getEmail());
        HistoriqueMedical historiqueMedical = historiqueRepository.findByPatient(patient);
        Consultation consultation = Consultation.builder().dateConsultation(new Date()).rendezVous(rendezVous).historiqueMedical(historiqueMedical).build();
        return repo.save(consultation);
    }

}
