package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Users.Staff;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public interface StaffRepository extends CrudRepository<Staff,Integer> {
    List<Staff> findAll();
    Staff findByCin(String cin);
    Staff findByEmail(String email);

    @Query("select count(s) from Staff s")
    int NbStaff();

    @Query("select s from Staff s where s.enable = false")
    List<Staff> findAllByEnabled();
    Staff deleteById(long id);

    @Transactional
    void deleteByEmail(String email);

    Staff findById(long id);

    @Query("select s FROM Staff s JOIN s.patients p WHERE p.id = :id")
    List<Staff> AllStaffByPatient(long id);

    List<Staff> findAllBySpecialityOrAdresseLikeIgnoreCase(String speciality,String Adresse);

    @Query("SELECT s FROM Staff s WHERE s.nom LIKE %:nom%")
    List<Staff> findAllByNomLikeIgnoreCase(@Param("nom") String nom);

    @Query("SELECT COUNT(*) FROM Staff s GROUP BY s.speciality")
    List<Integer> countStaffBySpeciality();

    @Query("SELECT DISTINCT s.speciality FROM Staff s")
    List<String> nomStaffBySpeciality();

}
