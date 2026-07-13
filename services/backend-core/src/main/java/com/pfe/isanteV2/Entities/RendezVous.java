package com.pfe.isanteV2.Entities;

import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.Entities.Users.Staff;
import jakarta.persistence.*;
import jakarta.validation.constraints.Future;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.util.Date;

@Entity
@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class RendezVous {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    long id;

    //accepter ou refuser ou en attendu
    @Enumerated(EnumType.STRING)
    EtatRendez etat;

    @Future
    Date date;

    @ManyToOne
    Patient patient;

    @ManyToOne
    Staff staff;

}
