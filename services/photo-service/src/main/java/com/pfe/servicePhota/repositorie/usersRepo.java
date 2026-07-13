package com.pfe.servicePhota.repositorie;

import com.pfe.servicePhota.entitee.Users;
import jakarta.transaction.Transactional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface usersRepo extends CrudRepository<Users,Long> {
    Users findByEmail(String email);

    @Transactional
    void deleteByEmail(String mail);
}
