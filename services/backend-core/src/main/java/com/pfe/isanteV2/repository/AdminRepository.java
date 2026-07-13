package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Users.Admin;
import jakarta.transaction.Transactional;
import org.springframework.data.repository.CrudRepository;

public interface AdminRepository extends CrudRepository<Admin,Integer> {
    Admin findByCin(String cin);

    Admin findByEmail(String mail);

    @Transactional
    void deleteByEmail(String mail);
}
