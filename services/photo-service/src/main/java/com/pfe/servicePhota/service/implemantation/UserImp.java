package com.pfe.servicePhota.service.implemantation;

import com.pfe.servicePhota.entitee.Users;
import com.pfe.servicePhota.repositorie.usersRepo;
import com.pfe.servicePhota.service.interfaces.UserInt;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class UserImp implements UserInt {
    final usersRepo Repo;
    @Override
    public Users savePhoto(Users photo) {
        return Repo.save(photo);
    }

    @Override
    public Users getPhotoByMail(String mail) {
        return Repo.findByEmail(mail);
    }

    @Override
    public void deletePhotoByMail(String mail) {
         Repo.deleteByEmail(mail);
    }
}
