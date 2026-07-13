package com.pfe.servicePhota.repositorie;

import com.pfe.servicePhota.entitee.cabinet;
import jakarta.transaction.Transactional;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface cabinetRepo extends CrudRepository<cabinet,Long> {
    List<cabinet> findAllByEmail(String mail);
    @Transactional
    boolean deleteAllByEmail(String mail);
    cabinet findByEmailAndNumero(String mail,long nemuro);
}
