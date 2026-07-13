package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Note;

import java.util.List;

public interface INoteService {
    List<Note> getAllUser(String email);

    Note addNote(Note note);

    void deleteNote(long id);
}
