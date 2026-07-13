package com.pfe.isanteV2.Entities;

import com.pfe.isanteV2.Entities.Users.Patient;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.Date;
import java.util.List;

@Builder
@Entity
@Data
@ToString
@AllArgsConstructor
@NoArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class HistoriqueMedical {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    boolean allerqique;
    Date creationDate;

    @OneToOne
    Patient patient;

    //c'est l'ensemble des consultation passez dans le plateforme
    @OneToMany(mappedBy = "historiqueMedical" )
    List<Consultation> consultationList;
}
