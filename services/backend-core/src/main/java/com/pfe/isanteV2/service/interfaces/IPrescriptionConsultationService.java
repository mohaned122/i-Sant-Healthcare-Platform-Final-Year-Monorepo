package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.PrescriptionConsultation;
import com.pfe.isanteV2.dto.PrescriptionDto;

public interface IPrescriptionConsultationService {
    PrescriptionConsultation getByConsultation(long id);
    PrescriptionConsultation addPrescription(PrescriptionConsultation prescriptionConsultation);
    PrescriptionConsultation addPrescriptionByConsultation(long id, PrescriptionDto prescriptionDto);
    PrescriptionConsultation updatePrescription(PrescriptionConsultation prescriptionConsultation);
}
