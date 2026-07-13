package com.pfe.isanteV2.Entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PrescriptionConsultation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String conseil;
    String Symptomes;
    String planTraitement;

    @OneToOne
    Consultation consultation;
}
