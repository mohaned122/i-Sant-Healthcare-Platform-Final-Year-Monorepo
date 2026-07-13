package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Consultation;
import com.pfe.isanteV2.Entities.PrescriptionConsultation;
import com.pfe.isanteV2.dto.PrescriptionDto;
import com.pfe.isanteV2.repository.ConsultationRepository;
import com.pfe.isanteV2.repository.PrescriptionRepository;
import com.pfe.isanteV2.service.interfaces.IPrescriptionConsultationService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PrescriptionConsultationService implements IPrescriptionConsultationService {
    final PrescriptionRepository repo;
    final ConsultationRepository consultationRepository;
    @Override
    public PrescriptionConsultation getByConsultation(long id) {
        Consultation consultation=consultationRepository.findById(id);
        return repo.findByConsultation(consultation);
    }

    @Override
    public PrescriptionConsultation addPrescription(PrescriptionConsultation prescriptionConsultation) {
        return repo.save(prescriptionConsultation);
    }

    @Override
    public PrescriptionConsultation addPrescriptionByConsultation(long id, PrescriptionDto prescriptionDto) {
        Consultation consultation = consultationRepository.findById(id);
        if (consultation == null){
            throw new RuntimeException("the consultation is null we can do nothing");
        }
        PrescriptionConsultation prescriptionConsultation = PrescriptionConsultation.builder().conseil(prescriptionDto.getConseil())
                .Symptomes(prescriptionDto.getSymptomes()).planTraitement(prescriptionDto.getPlanTraitement()).consultation(consultation).build();
        return repo.save(prescriptionConsultation);
    }

    @Override
    public PrescriptionConsultation updatePrescription(PrescriptionConsultation prescriptionConsultation) {
        return repo.save(prescriptionConsultation);
    }
}
