package com.pfe.isanteV2.service.interfaces;

import com.pfe.isanteV2.Entities.Message;
import com.pfe.isanteV2.dto.MessageDto;

import java.util.List;

public interface IMessageService {
    Message sendMessage(MessageDto messageDto);
    List<Message> getAllMessagePatient(long idPatient);
}
