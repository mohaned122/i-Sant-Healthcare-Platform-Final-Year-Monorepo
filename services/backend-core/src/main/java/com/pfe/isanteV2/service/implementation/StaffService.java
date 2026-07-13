package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Users.Staff;
import com.pfe.isanteV2.dto.SpeciatlityCounting;
import com.pfe.isanteV2.repository.StaffRepository;
import com.pfe.isanteV2.service.interfaces.IStaffService;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.TreeMap;

@Service
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
public class StaffService implements IStaffService {
    final StaffRepository repo;

    @Override
    public List<Staff> getAllStaff() {
        return repo.findAll();
    }

    @Override
    public Staff getStaffByEmail(String email) {
        return repo.findByEmail(email);
    }

    @Override
    public List<Staff> getAllActive() {
        return repo.findAllByEnabled();
    }

    @Override
    public Staff updateStaff(Staff staff) {
        return repo.save(staff);
    }

    @Override
    public void deleteStaffByMail(String mail) {
        repo.deleteByEmail(mail);
    }

    @Override
    public Staff getById(long id) {
        return repo.findById(id);
    }

    @Override
    public List<Staff> getAllStaffbyPatient(long id) {
        return repo.AllStaffByPatient(id);
    }

    @Override
    public List<Staff> getByName(String nom) {
        return repo.findAllByNomLikeIgnoreCase(nom);
    }

    @Override
    public List<Staff> getBySpecialityOrAdress(String Speciality, String adresse) {
        return repo.findAllBySpecialityOrAdresseLikeIgnoreCase(Speciality,adresse);
    }

    @Override
    public Staff activeAccount(long id) {
        Staff staff = repo.findById(id);
        staff.setEnable(true);
        return repo.save(staff);
    }

    @Override
    public int staffNumber() {
        return repo.NbStaff();
    }

    @Override
    public SpeciatlityCounting specialityCounting() {
        SpeciatlityCounting sep = SpeciatlityCounting.builder().stat(repo.countStaffBySpeciality()).nom(repo.nomStaffBySpeciality()).build();
        return sep;
    }
}
