package com.pfe.servicePhota.service.interfaces;

import com.pfe.servicePhota.entitee.medicament;

public interface MedicamentInt {
    medicament savePhoto(medicament photo);
    medicament getPhotoByName(String name);
    medicament getPhotoByCodeBare(String codeBar);
    boolean deletePhotoByName(String name);
}
