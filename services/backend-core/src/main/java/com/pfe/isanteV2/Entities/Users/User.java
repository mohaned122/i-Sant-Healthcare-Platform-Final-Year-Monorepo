package com.pfe.isanteV2.Entities.Users;

import com.pfe.isanteV2.Entities.Note;
import com.pfe.isanteV2.Entities.Role;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.*;
import lombok.experimental.FieldDefaults;
import lombok.experimental.SuperBuilder;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Date;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
@ToString
@FieldDefaults(level = AccessLevel.PROTECTED)
@Inheritance(strategy = InheritanceType.TABLE_PER_CLASS)
public abstract class User implements UserDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    Long id;
    @Column(nullable = false)
    String adresse;
    @Column(nullable = false)
    String pass;
    @Column(nullable = false)
    String prenom;
    @Column(nullable = false)
    String nom;

    @Column(unique = true)
    String cin;

    @Column(unique = true)
    String tel;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    Role role;


    @Column(unique = true,nullable = false)
    String email;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    Sexe sexe;

    Date dateNaissance;

    boolean enable;

    @Override
    // Renvoie une collection d'objets GrantedAuthority qui représentent les autorisations accordées à l'utilisateur
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role.name()));
    }

    @Override
    public String getUsername() {
        // email in our case
        return email;
    }



    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return this.enable;
    }
}
