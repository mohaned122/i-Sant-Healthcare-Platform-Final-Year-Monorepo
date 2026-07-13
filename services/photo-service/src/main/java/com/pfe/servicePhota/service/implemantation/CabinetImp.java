package com.pfe.servicePhota.service.implemantation;

import com.pfe.servicePhota.entitee.cabinet;
import com.pfe.servicePhota.repositorie.cabinetRepo;
import com.pfe.servicePhota.service.interfaces.CabinetInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class CabinetImp implements CabinetInt {
    final cabinetRepo Repo;
    @Override
    public List<cabinet> savePhoto(List<cabinet> photoList) {
        return (List<cabinet>) Repo.saveAll(photoList);
    }

    @Override
    public cabinet getPhotoByMail(String mail, long num) {
        return Repo.findByEmailAndNumero(mail,num);
    }

    @Override
    public List<cabinet> getAllPhotoByMail(String mail) {
        return Repo.findAllByEmail(mail);
    }

    @Override
    public void deletePhotoByid(long id) {
        Repo.deleteById(id);
    }
}
