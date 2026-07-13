package com.pfe.servicePhota.repositorie;

import com.pfe.servicePhota.entitee.about;
import org.springframework.data.repository.CrudRepository;

public interface aboutRepo extends CrudRepository<about,Long> {
    about findBySujet(String sujet);
}
