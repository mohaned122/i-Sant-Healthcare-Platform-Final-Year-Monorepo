package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.validation;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ValidationRepository extends CrudRepository<validation,Long> {
    validation findByToken(String token);
}
