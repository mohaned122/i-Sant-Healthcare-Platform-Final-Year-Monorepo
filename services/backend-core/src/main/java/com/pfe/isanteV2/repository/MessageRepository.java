package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Message;
import com.pfe.isanteV2.Entities.Users.Patient;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface MessageRepository extends CrudRepository<Message,Integer> {
    List<Message> findAllByRecever(Patient recever);
}
