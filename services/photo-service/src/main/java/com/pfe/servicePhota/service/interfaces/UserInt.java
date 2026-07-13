package com.pfe.servicePhota.service.interfaces;

import com.pfe.servicePhota.entitee.Users;

public interface UserInt {
    Users savePhoto(Users photo);
    Users getPhotoByMail(String mail);
    void deletePhotoByMail(String mail);
}
