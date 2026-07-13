package com.pfe.isanteV2.Entities;

import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.Entities.Users.Staff;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Entity
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    long id;

    @NotBlank
    String msg;

    @NotNull
    @ManyToOne
    Staff sender;

    @NotNull
    @ManyToOne
    Patient recever;
}
