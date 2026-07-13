package com.pfe.isanteV2.dto;

import com.pfe.isanteV2.Entities.Role;
import com.pfe.isanteV2.Entities.Users.GroupeSanguin;
import com.pfe.isanteV2.Entities.Users.Sexe;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SignUpRequest {

    //user
    @NotBlank(message = "prenom doit étre non vide")
    private String firstName;
    @NotBlank(message = "nom doit étre non vide")
    private String lastName;
    @NotBlank
    @Email(message = "please entre a valide email")
    private String email;
    @NotBlank
    @Pattern(regexp = "^[a-zA-Z0-9@$!%*?&]{6,}$")
    private String password;
    @NotNull
    private Role role;
    private String cin;
    @NotNull
    private Sexe genre;
    @Pattern(regexp = "^[4|9|2|5][0-9]{7}$")
    private String tel;
    @Past
    private Date dateNaissance;
    private String adress;

    //patient
    private Double taille;
    private double poids;
    private GroupeSanguin groupeSanguin;

    //Staff
    private String speciality;
    private String num_bereau_ordre;
    private String cnam;
    private String certification;

    //admin
    private double sal;

}