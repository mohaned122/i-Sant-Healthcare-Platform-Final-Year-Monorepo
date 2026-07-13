package com.pfe.servicePhota.service.interfaces;

import com.pfe.servicePhota.entitee.cabinet;

import java.util.List;

public interface CabinetInt {
    List<cabinet> savePhoto(List<cabinet> photoList);
    cabinet getPhotoByMail(String mail, long num);
    List<cabinet> getAllPhotoByMail(String mail);
    void deletePhotoByid(long id);
}
