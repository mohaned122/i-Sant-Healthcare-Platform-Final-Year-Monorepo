package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.EtatRendez;
import com.pfe.isanteV2.Entities.RendezVous;
import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.Entities.Users.Staff;
import com.pfe.isanteV2.repository.PatientRepository;
import com.pfe.isanteV2.repository.RendezRepository;
import com.pfe.isanteV2.repository.StaffRepository;
import com.pfe.isanteV2.service.interfaces.EmailSender;
import com.pfe.isanteV2.service.interfaces.IRendezVousService;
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
public class RendezVousService implements IRendezVousService {
    final RendezRepository repo;
    final PatientRepository patientRepository;
    final StaffRepository staffRepository;
    EmailSender emailSender;
    @Override
    public List<RendezVous> getALLByPatientId(String email) {
        Patient patient = patientRepository.findByEmail(email);
        return repo.findAllByPatient(patient);
    }

    @Override
    public List<RendezVous> getbyEtatPatient(String email, EtatRendez etat) {
        Patient patient = patientRepository.findByEmail(email);
        return repo.findAllByPatientAndEtat(patient,etat);
    }

    @Override
    public List<RendezVous> getALLByStaffId(String email) {
        Staff staff= staffRepository.findByEmail(email);
        return repo.findAllByStaff(staff);
    }

    @Override
    public RendezVous getById(long id) {
        return repo.findById(id);
    }

    @Override
    public RendezVous addRendezVous(RendezVous rendezVous) {
        return repo.save(rendezVous);
    }

    @Override
    public void AnnulerRendezVous(long id) {
        repo.deleteById(id);
    }

    @Override
    public RendezVous addRendez(long idPatient, long idStaff, Date date) {
        Patient patient = patientRepository.findById(idPatient);
        Staff staff = staffRepository.findById(idStaff);
        RendezVous rendezVous = RendezVous.builder().patient(patient).staff(staff).date(date).etat(EtatRendez.WAITING).build();
        emailSender.sendEmail(staff.getEmail(), "vous avez un nouveau rendez-vous");
        return repo.save(rendezVous);
    }

    @Override
    public RendezVous acceptRendez(long id,long bool) {
        RendezVous rendezVous = repo.findById(id);
        if (bool == 1){
            rendezVous.setEtat(EtatRendez.ACCEPT);
            Staff staff = rendezVous.getStaff();
            String emailBody = "<h3>Bonjour " +rendezVous.getPatient().getPrenom()+"</h3>\n"+
                    "    <p>votre médecin(e) "+rendezVous.getStaff().getNom()+" "+rendezVous.getStaff().getPrenom()+" confirme leur disponibilité pour le rendez-vous.</p>\n" +
                    "    <p>Merci de choisir notre plateforme.</p>\n" +
                    "    <p>Cordialement,</p>";
            emailSender.sendEmail(rendezVous.getPatient().getEmail(),emailBody);
            if(!staff.getPatients().contains(rendezVous.getPatient())){
                staff.getPatients().add(rendezVous.getPatient());
                staffRepository.save(staff);
            }
        }else{
            String emailBody = "<h3>Bonjour " +rendezVous.getPatient().getPrenom()+"</h3>\n"+
                    "    <p>malheuresement votre médecin(e)"+rendezVous.getStaff().getNom()+" "+rendezVous.getStaff().getPrenom()+" n'ai pas disponible, nous avons vraiment désolée.</p>\n" +
                    "    <p>Nous vous proposons de choisir un autre médecin.</p>\n" +
                    "    <p>Cordialement,</p>";
            emailSender.sendEmail(rendezVous.getPatient().getEmail(),emailBody);
            rendezVous.setEtat(EtatRendez.REFUSE);
        }
        return repo.save(rendezVous);
    }

    @Override
    public List<Integer> rendezCount() {
        List<Integer> list =new ArrayList<Integer>();
        list.add(repo.nbAccept());
        list.add(repo.nbRefus());
        return list;
    }

    @Override
    public List<Integer> rendezCountByEmail(String email) {
        List<Integer> list =new ArrayList<Integer>();
        list.add(repo.nbAcceptByEmail(email));
        list.add(repo.nbAcceptRefusByEmail(email));
        return list;
    }

}
