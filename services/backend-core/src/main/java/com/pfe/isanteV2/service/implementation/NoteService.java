package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Note;
import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.repository.NoteRepository;
import com.pfe.isanteV2.repository.UserRepository;
import com.pfe.isanteV2.service.interfaces.INoteService;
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
public class NoteService implements INoteService {
    final NoteRepository repo;
    final UserRepository userRepository;
    @Override
    public List<Note> getAllUser(String email) {
        User user= userRepository.findByEmail(email) ;
        return repo.findAllByUser(user);
    }

    @Override
    public Note addNote(Note note) {
        return repo.save(note);
    }

    @Override
    public void deleteNote(long id) {
        repo.deleteById(id);
    }
}
