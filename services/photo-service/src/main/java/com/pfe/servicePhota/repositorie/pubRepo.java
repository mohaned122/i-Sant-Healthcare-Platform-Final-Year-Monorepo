package com.pfe.servicePhota.repositorie;

import com.pfe.servicePhota.entitee.publicite;
import jakarta.transaction.Transactional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface pubRepo extends CrudRepository<publicite,Long> {

    publicite findByPubMail(String mail);

    @Transactional
    boolean deleteByPubMail(String mail);
}
