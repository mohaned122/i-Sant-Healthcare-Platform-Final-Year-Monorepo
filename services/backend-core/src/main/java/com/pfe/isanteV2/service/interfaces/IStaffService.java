package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Users.Staff;
import com.pfe.isanteV2.dto.SpeciatlityCounting;

import java.util.List;
import java.util.TreeMap;

public interface IStaffService {
    Iterable<Staff> getAllStaff();
    Staff getStaffByEmail(String email);

    List<Staff> getAllActive();
    Staff updateStaff(Staff staff);
    void deleteStaffByMail(String mail);
    Staff getById(long id);
    List<Staff> getAllStaffbyPatient(long id);

    List<Staff> getByName(String nom);
    List<Staff> getBySpecialityOrAdress(String Speciality,String adresse);

    Staff activeAccount(long id);
    int staffNumber();
    SpeciatlityCounting specialityCounting();
}
