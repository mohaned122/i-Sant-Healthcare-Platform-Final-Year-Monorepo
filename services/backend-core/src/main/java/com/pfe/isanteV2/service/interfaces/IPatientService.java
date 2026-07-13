package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Users.Patient;

import java.util.List;

public interface IPatientService {
    Patient getById(long id);
    Patient getByMail(String email);
    Patient addPatient(Patient patient);
    Patient updatePatient(Patient patient);
    void deleteByMail(String email);

    List<Integer> nbPatient();
}
