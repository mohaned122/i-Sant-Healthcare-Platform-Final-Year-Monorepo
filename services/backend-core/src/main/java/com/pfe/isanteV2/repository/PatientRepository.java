package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Users.Patient;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PatientRepository extends CrudRepository<Patient,Integer> {
    Patient findByEmail(String email);

    Patient findByCin(String cin);

    void deleteById(long id);

    @Transactional
    void deleteByEmail(String email);

    Patient findById(long id);
    @Query("select count(p) from Patient p where p.sexe = 'HOMME' ")
    int NbHomme();
    @Query("select count(p) from Patient p where p.sexe = 'Femme' ")
    int NbFemme();
}
