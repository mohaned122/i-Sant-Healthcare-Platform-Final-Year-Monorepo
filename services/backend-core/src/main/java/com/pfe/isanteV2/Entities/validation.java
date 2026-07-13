package com.pfe.isanteV2.Entities;

import com.pfe.isanteV2.Entities.Users.User;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.experimental.FieldDefaults;

import java.util.Calendar;
import java.util.Date;

@Data
@Entity
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class validation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    String token;
    Date expirationTime;
    static final int EXPIRATION_TIME = 90;
    @ManyToOne
    User user;
    public validation(String token, User user) {
        super();
        this.token = token;
        this.user = user;
        this.expirationTime = this.getValidationTokenExpirationTime();
    }
    public validation(String token) {
        super();
        this.token = token;
        this.expirationTime = this.getValidationTokenExpirationTime();
    }
    public Date getValidationTokenExpirationTime() {
        Calendar calendar = Calendar.getInstance();
        calendar.setTimeInMillis(new Date().getTime());
        calendar.add(Calendar.MINUTE, EXPIRATION_TIME);
        return new Date(calendar.getTime().getTime());
    }
}
