package com.pfe.isanteV2.Entities.Users;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import lombok.*;
import lombok.experimental.FieldDefaults;
import lombok.experimental.SuperBuilder;

import java.util.List;

@Entity
@Data
@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Patient extends User {
    @Min(value = 40)
    @Positive
    double taille;

    @Min(value = 5)
    @Positive
    double poids;

    @Enumerated(EnumType.STRING)
    GroupeSanguin groupeSanguin;


    @Override
    public String getPassword() {
        return this.pass;
    }
}
