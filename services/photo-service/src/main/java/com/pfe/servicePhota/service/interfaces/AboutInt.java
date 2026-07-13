package com.pfe.servicePhota.service.interfaces;

import com.pfe.servicePhota.entitee.about;

public interface AboutInt {
    about savePhoto(about photo);
    about getPhotoBySujet(String sujet);
}
