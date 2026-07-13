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
public class publicite {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    String name;

    @Column(unique = true)
    @Email(message = "please give me a valid mail")
    String pubMail;

    String filePath;

    String slogon;

    String type;
}
