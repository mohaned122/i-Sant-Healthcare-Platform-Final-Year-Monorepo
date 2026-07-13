package com.pfe.isanteV2.Entities.Users;

import jakarta.persistence.Entity;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import lombok.*;
import lombok.experimental.FieldDefaults;
import lombok.experimental.SuperBuilder;

import java.util.Date;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Admin extends User{
    Date startWork;

    @Min(value = 300)
    @Positive(message = "it must be positive")
    double sal;

    @Override
    public String getPassword() {
        return this.pass;
    }
}
