package com.pfe.isanteV2.Entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;
import org.springframework.data.annotation.CreatedDate;

import java.util.Date;

@Builder
@Data
@Entity
@AllArgsConstructor
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Consultation {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    @CreatedDate
    Date dateConsultation;

    @OneToOne
    RendezVous rendezVous;

    @JsonIgnore
    @ManyToOne
    HistoriqueMedical historiqueMedical;
}
