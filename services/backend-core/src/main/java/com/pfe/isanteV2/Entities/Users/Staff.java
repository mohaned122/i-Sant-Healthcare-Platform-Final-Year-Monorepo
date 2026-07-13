package com.pfe.isanteV2.Entities.Users;

import com.pfe.isanteV2.Entities.RendezVous;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.experimental.SuperBuilder;

import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
@ToString
public class Staff extends User{
    @NotBlank
    String speciality;

    @NotBlank
    @Pattern(regexp = "[A-Z]{2,4}[0-9]{5}")
    @Column(unique = true)
    String num_bereau_ordre;

    @Pattern(regexp = "[0-9]{12}")
    @Column(unique = true)        
    String cnam;

    @NotBlank
    String certification;

    @ManyToMany( cascade = CascadeType.REMOVE)
    private List<Patient> patients = new ArrayList<>();

    @Override
    public String getPassword() {
        return this.pass;
    }
}
