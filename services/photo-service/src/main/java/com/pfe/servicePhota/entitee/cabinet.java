package com.pfe.servicePhota.entitee;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Builder
@Data
@Entity
@AllArgsConstructor
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class cabinet {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    String name;

    long numero;

    String filePath;

    @Email(message = "please entre a valid email")
    String email;

    String type;
}
