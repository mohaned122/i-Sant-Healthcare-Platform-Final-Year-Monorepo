package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Users.Staff;
import com.pfe.isanteV2.dto.SpeciatlityCounting;
import com.pfe.isanteV2.service.interfaces.IStaffService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.websocket.server.PathParam;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.TreeMap;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/staff")
@CrossOrigin
@Tag(name = "Gestion des staff",description = "les apis pour gérer tout les Docteur")
public class StaffControlleur {
    final IStaffService staffService;
    @GetMapping("get/{email}")
    public ResponseEntity<Staff> getStaffByEmail(@PathVariable String email) {
        Staff staff = staffService.getStaffByEmail(email);
        if (staff == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staff);
    }

    @GetMapping("getById/{id}")
    public ResponseEntity<Staff> getStaffById(@PathVariable long id) {
        Staff staff = staffService.getById(id);
        if (staff == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staff);
    }

    @GetMapping("getAll")
    public ResponseEntity<List<Staff>> getAllStaff() {
        List<Staff> staffs = (List<Staff>) staffService.getAllStaff();
        if (staffs == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staffs);
    }

    @GetMapping("getAllActive")
    public ResponseEntity<List<Staff>> getAllActive() {
        List<Staff> staffs = (List<Staff>) staffService.getAllActive();
        if (staffs == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staffs);
    }

    @GetMapping("getAllByPatient/{id}")
    public ResponseEntity<List<Staff>> getAllByPatient(@PathVariable long id) {
        List<Staff> staffs =  staffService.getAllStaffbyPatient(id);
        if (staffs == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staffs);
    }

    @GetMapping("getAllByNom")
    public ResponseEntity<List<Staff>> getAllByNom(@RequestParam String nom) {
        List<Staff> staffs =  staffService.getByName(nom);
        if (staffs == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staffs);
    }

    @GetMapping("getAllByAdressSpeciality")
    public ResponseEntity<List<Staff>> getAllByAdressSpeciality(@RequestParam String speciality,@RequestParam String adresse) {
        List<Staff> staffs =  staffService.getBySpecialityOrAdress(speciality,adresse);
        if (staffs == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(staffs);
    }

    @PutMapping("update")
    public ResponseEntity<Staff> updateStaff(@RequestBody Staff staff) {
        Staff updatedStaff = staffService.updateStaff(staff);
        return ResponseEntity.ok(updatedStaff);
    }

    @GetMapping("active/{id}")
    public ResponseEntity<Staff> ActivezStaff(@PathVariable long id) {
        Staff updatedStaff = staffService.activeAccount(id);
        return ResponseEntity.ok(updatedStaff);
    }

    @GetMapping("counting")
    public int nbStaff(){
        return staffService.staffNumber();
    }

    @DeleteMapping("delete/{email}")
    public ResponseEntity<Void> deleteStaffByMail(@PathVariable String email) {
        staffService.deleteStaffByMail(email);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("specialityCount")
    public SpeciatlityCounting countSpeciality(){
        return  staffService.specialityCounting();
    }
}
