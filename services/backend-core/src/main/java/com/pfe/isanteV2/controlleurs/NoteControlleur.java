package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Note;
import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.service.interfaces.INoteService;
import com.pfe.isanteV2.service.interfaces.IUserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/Note")
@CrossOrigin
@Tag(name = "Gestion des note",description = "les apis pour gérer tout les note utilisateur")
public class NoteControlleur {
    final INoteService noteService;
    final IUserService iUserService;
    @GetMapping("get/{email}")
    public ResponseEntity<List<Note>> getUserNotes(@PathVariable String email) {
        List<Note> notes =  noteService.getAllUser(email);
        return ResponseEntity.ok(notes);
    }

    @PostMapping("add")
    public ResponseEntity<Note> addNote(@RequestBody Note note) {
        Note addedNote = noteService.addNote(note);
        return ResponseEntity.ok(addedNote);
    }

    @PostMapping("addBy/{email}")
    public ResponseEntity<Note> addNoteByEmail(@PathVariable String email,@RequestBody Note note) {
        User user = iUserService.getByMail(email);
        note.setUser(user);
        Note addedNote = noteService.addNote(note);
        return ResponseEntity.ok(addedNote);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<?> deleteNote(@PathVariable long id) {
        noteService.deleteNote(id);
        return ResponseEntity.noContent().build();
    }
}
