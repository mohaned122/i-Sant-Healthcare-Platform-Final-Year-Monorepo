package com.pfe.servicePhota.repositorie;

import com.pfe.servicePhota.entitee.medicament;
import jakarta.transaction.Transactional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface medicamentRepo extends CrudRepository<medicament,Long> {
    medicament findAllByName(String name);

    medicament findAllByCodebar(String codeBar);

    @Transactional
    boolean deleteByName(String name);
}
