package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Medicament;

import java.util.List;

public interface IMedicamentService {
    Iterable<Medicament> getAll();
    Medicament addMedicament(Medicament medicament);
    Medicament deleteMedicament(long id);
    List<String> getAllMedicamentNames();
}
