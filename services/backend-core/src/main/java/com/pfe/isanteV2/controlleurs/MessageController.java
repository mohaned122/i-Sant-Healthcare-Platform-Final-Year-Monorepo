package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Message;
import com.pfe.isanteV2.dto.MessageDto;
import com.pfe.isanteV2.service.interfaces.IMessageService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@Slf4j
@FieldDefaults(level = AccessLevel.PRIVATE)
@RequestMapping("api/v1/Message")
@Tag(name = "Gestion des Message",description = "les apis pour gérer tout les messages entre staff et patient")
@CrossOrigin
public class MessageController {
    final IMessageService messageService;

    @GetMapping("allMessage/{id}")
    public List<Message> getAllMsgPatient(@PathVariable long id){
        return messageService.getAllMessagePatient(id);
    }

    @PostMapping("add")
    public Message addMessage(@RequestBody MessageDto messageDto){
        return messageService.sendMessage(messageDto);
    }
}
