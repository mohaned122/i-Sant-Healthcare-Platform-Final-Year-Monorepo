package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Users.Admin;
import com.pfe.isanteV2.repository.AdminRepository;
import com.pfe.isanteV2.service.interfaces.IAdminService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;


@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AdminService implements IAdminService {
    final AdminRepository repo;
    @Override
    public Admin getByMail(String mail) {
        return repo.findByEmail(mail);
    }

    @Override
    public Admin addAdmin(Admin admin) {
        return repo.save(admin);
    }

    @Override
    public Admin updateAdmin(Admin admin) {
        return repo.save(admin);
    }

    @Override
    public void deleteByMail(String mail) {
        repo.deleteByEmail(mail);
    }

    @Override
    public Iterable<Admin> getAllAdmin() {
        return repo.findAll();
    }
}
