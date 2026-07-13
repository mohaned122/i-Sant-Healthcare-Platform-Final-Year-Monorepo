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
public class medicament {
    @Id
    @GeneratedValue(strategy = GenerationType.TABLE)
    long id;

    @Column(unique = true)
    private String name;

    @Column(unique = true)
    String codebar;

    String filePath;

    String type;
}
