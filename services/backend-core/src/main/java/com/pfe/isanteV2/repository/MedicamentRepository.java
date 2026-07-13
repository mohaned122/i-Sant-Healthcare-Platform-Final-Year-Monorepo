package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Medicament;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface MedicamentRepository extends CrudRepository<Medicament,Integer> {
    Medicament deleteById(long id);
    Medicament findByName(String name);
    @Query("select m.name from Medicament m")
    List<String> findAllMedicamentNames();
}
