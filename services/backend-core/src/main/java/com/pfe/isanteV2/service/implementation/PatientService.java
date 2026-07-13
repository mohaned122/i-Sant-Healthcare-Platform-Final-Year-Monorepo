package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.repository.PatientRepository;
import com.pfe.isanteV2.service.interfaces.IPatientService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PatientService implements IPatientService {
    final PatientRepository repo;

    @Override
    public Patient getById(long id) {
        return repo.findById(id);
    }

    @Override
    public Patient getByMail(String email) {
        return repo.findByEmail(email);
    }

    @Override
    public Patient addPatient(Patient patient) {
        return repo.save(patient);
    }

    @Override
    public Patient updatePatient(Patient patient) {
        return repo.save(patient);
    }

    @Override
    public void deleteByMail(String email) {
        repo.deleteByEmail(email);
    }

    @Override
    public List<Integer> nbPatient() {
        List<Integer> list = new ArrayList<Integer>();
        list.add(repo.NbHomme());
        list.add(repo.NbFemme());
        return list;
    }
}
