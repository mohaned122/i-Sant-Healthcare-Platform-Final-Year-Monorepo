package com.pfe.servicePhota.service.interfaces;

import com.pfe.servicePhota.entitee.publicite;

public interface PubliciteInt {
    publicite savePhoto(publicite photo);
    publicite getPhotoByMail(String mail);
    boolean deletePhoto(String mail);
}
