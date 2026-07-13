package com.pfe.servicePhota.entitee;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

@Builder
@Data
@Entity
@AllArgsConstructor
@NoArgsConstructor
@ToString
@FieldDefaults(level = AccessLevel.PRIVATE)
public class about {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    String sujet;

    String type;

    String filePath;
}
