package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Users.Admin;

public interface IAdminService {
    Admin getByMail(String mail);
    Admin addAdmin(Admin admin);
    Admin updateAdmin(Admin admin);
    void deleteByMail(String mail);
    Iterable<Admin> getAllAdmin();
}
