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
public class Users {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    String name;

    String filePath;

    @Column(unique = true)
    @Email(message = "please entre a valid email")
    String email;

    String type;
}
