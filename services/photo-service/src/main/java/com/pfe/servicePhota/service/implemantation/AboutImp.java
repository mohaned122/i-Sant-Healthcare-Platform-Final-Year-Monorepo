package com.pfe.servicePhota.service.implemantation;

import com.pfe.servicePhota.entitee.about;
import com.pfe.servicePhota.repositorie.aboutRepo;
import com.pfe.servicePhota.service.interfaces.AboutInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AboutImp implements AboutInt {
    final aboutRepo Repo;
    @Override
    public about savePhoto(about photo) {
        return Repo.save(photo);
    }

    @Override
    public about getPhotoBySujet(String sujet) {
        return Repo.findBySujet(sujet);
    }
}
