package com.pfe.isanteV2.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class Swagger {
    @Bean
    public OpenAPI SpringShopOpenApi(){
        return new OpenAPI().info(infoAPI());
    }

    @Bean
    public Info infoAPI(){
        return new Info().title("springDoc").description("i-santé doc").contact(contactAPI());
    }

    @Bean
    public Contact contactAPI(){
        return new Contact().name("equipe Dev spring")
                .email("mohanned.zayoud@esen.tn")
                .url("https://www.facebook.com/profile.php?id=100095245816726&sk=about&locale=fr_FR");
    }

    @Bean
    public GroupedOpenApi groupPateint(){
        return GroupedOpenApi.builder()
                .group("Patient group")
                .pathsToMatch("/api/v1/patient/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupAdmin(){
        return GroupedOpenApi.builder()
                .group("Admin group")
                .pathsToMatch("/api/v1/admin/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupStaff(){
        return GroupedOpenApi.builder()
                .group("Staff group")
                .pathsToMatch("/api/v1/staff/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupHistorique(){
        return GroupedOpenApi.builder()
                .group("Medical History group")
                .pathsToMatch("/api/v1/historique/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupRendezVous(){
        return GroupedOpenApi.builder()
                .group("Rendez vous group")
                .pathsToMatch("/api/v1/rendezvous/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupUser(){
        return GroupedOpenApi.builder()
                .group("All User group")
                .pathsToMatch("/api/v1/users/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupNote(){
        return GroupedOpenApi.builder()
                .group("Note group")
                .pathsToMatch("/api/v1/Note/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupMedicament(){
        return GroupedOpenApi.builder()
                .group("medicament group")
                .pathsToMatch("/api/v1/Medicament/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupConsultation(){
        return GroupedOpenApi.builder()
                .group("Consultation group")
                .pathsToMatch("/api/v1/Consultation/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupPrescription(){
        return GroupedOpenApi.builder()
                .group("Prescription group")
                .pathsToMatch("/api/v1/Prescription/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupOrdenance(){
        return GroupedOpenApi.builder()
                .group("Ordenance group")
                .pathsToMatch("/api/v1/Ordenance/**")
                .pathsToExclude("**")
                .build();
    }

    @Bean
    public GroupedOpenApi groupfacture(){
        return GroupedOpenApi.builder()
                .group("facture group")
                .pathsToMatch("/api/v1/facture/**")
                .pathsToExclude("**")
                .build();
    }
}
