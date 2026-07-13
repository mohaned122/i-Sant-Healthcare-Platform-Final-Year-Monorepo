package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Users.User;

import java.util.List;

public interface IUserService {
    List<User> getAllUsers();
    User getByMail(String email);
}
