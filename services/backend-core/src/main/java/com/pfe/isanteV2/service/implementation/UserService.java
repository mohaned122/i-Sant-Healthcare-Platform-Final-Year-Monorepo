package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.repository.UserRepository;
import com.pfe.isanteV2.service.interfaces.IUserService;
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
public class UserService implements IUserService {
    final UserRepository repo;
    @Override
    public List<User> getAllUsers() {
        return repo.findAll();
    }

    @Override
    public User getByMail(String email) {
        return repo.findByEmail(email);
    }
}
