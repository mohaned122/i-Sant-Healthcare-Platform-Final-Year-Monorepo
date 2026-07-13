package com.pfe.isanteV2.repository;

import com.pfe.isanteV2.Entities.Note;
import com.pfe.isanteV2.Entities.Users.User;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NoteRepository extends CrudRepository<Note,Long> {
    List<Note> findAllByUser(User user);
}
