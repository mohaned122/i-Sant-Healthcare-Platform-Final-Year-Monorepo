package com.pfe.servicePhota.service.implemantation;

import com.pfe.servicePhota.entitee.medicament;
import com.pfe.servicePhota.repositorie.medicamentRepo;
import com.pfe.servicePhota.service.interfaces.MedicamentInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class MedicamentImp implements MedicamentInt {
    final medicamentRepo Repo;
    @Override
    public medicament savePhoto(medicament photo) {
        return Repo.save(photo);
    }

    @Override
    public medicament getPhotoByName(String name) {
        return Repo.findAllByName(name);
    }

    @Override
    public medicament getPhotoByCodeBare(String codeBar) {
        return Repo.findAllByCodebar(codeBar);
    }


    @Override
    public boolean deletePhotoByName(String name) {
        return Repo.deleteByName(name);
    }
}
