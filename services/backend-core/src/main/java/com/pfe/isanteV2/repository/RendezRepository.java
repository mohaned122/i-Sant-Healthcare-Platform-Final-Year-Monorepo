package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.EtatRendez;
import com.pfe.isanteV2.Entities.RendezVous;
import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.Entities.Users.Staff;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface RendezRepository extends CrudRepository<RendezVous,Long> {
    void deleteById(long id);

    List<RendezVous> findAllByPatientAndEtat(Patient patient, EtatRendez etat);

    List<RendezVous> findAllByPatient(Patient patient);

    List<RendezVous> findAllByStaff(Staff staff);

    RendezVous findById(long id);

    @Query("select count (r) from RendezVous r where r.etat = 'ACCEPT'")
    int nbAccept();
    @Query("select count (r) from RendezVous r where r.etat = 'REFUSE'")
    int nbRefus();
    @Query("select count (r) from RendezVous r where r.etat = 'ACCEPT' and r.staff.email = :email")
    int nbAcceptByEmail(@Param("email") String email);
    @Query("select count (r) from RendezVous r where r.etat = 'REFUSE' and r.staff.email = :email")
    int nbAcceptRefusByEmail(@Param("email") String email);
}
