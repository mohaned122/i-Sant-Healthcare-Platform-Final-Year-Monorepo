package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Medicament;
import com.pfe.isanteV2.repository.MedicamentRepository;
import com.pfe.isanteV2.service.interfaces.IMedicamentService;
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
public class MedicamentService implements IMedicamentService {
    final MedicamentRepository repo;
    @Override
    public Iterable<Medicament> getAll() {
        return repo.findAll();
    }

    @Override
    public Medicament addMedicament(Medicament medicament) {
        return repo.save(medicament);
    }

    @Override
    public Medicament deleteMedicament(long id) {
        return repo.deleteById(id);
    }

    @Override
    public List<String> getAllMedicamentNames() {
        return repo.findAllMedicamentNames();
    }
}
