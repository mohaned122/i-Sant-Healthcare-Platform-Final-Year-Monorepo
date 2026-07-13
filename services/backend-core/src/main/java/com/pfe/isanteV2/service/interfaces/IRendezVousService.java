package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.EtatRendez;
import com.pfe.isanteV2.Entities.RendezVous;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;

public interface IRendezVousService {
    List<RendezVous> getALLByPatientId(String email);
    List<RendezVous> getbyEtatPatient(String email, EtatRendez etat);
    List<RendezVous> getALLByStaffId(String email);
    RendezVous getById(long id);
    RendezVous addRendezVous(RendezVous rendezVous);
    void AnnulerRendezVous(long id);
    RendezVous addRendez(long idPatient, long idStaff, Date date);
    RendezVous acceptRendez(long id,long bool);

    List<Integer> rendezCount();
    List<Integer> rendezCountByEmail(String email);
}
