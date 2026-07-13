package com.pfe.servicePhota.service.implemantation;

import com.pfe.servicePhota.entitee.publicite;
import com.pfe.servicePhota.repositorie.pubRepo;
import com.pfe.servicePhota.service.interfaces.PubliciteInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PubliciteImp implements PubliciteInt {
    final pubRepo Repo;
    @Override
    public publicite savePhoto(publicite photo) {
        return Repo.save(photo);
    }

    @Override
    public publicite getPhotoByMail(String mail) {
        return Repo.findByPubMail(mail);
    }

    @Override
    public boolean deletePhoto(String mail) {
        return Repo.deleteByPubMail(mail);
    }
}
