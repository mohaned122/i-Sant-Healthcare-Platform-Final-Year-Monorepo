package com.pfe.isanteV2.service.implementation;

import com.pfe.isanteV2.Entities.Message;
import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.Entities.Users.Staff;
import com.pfe.isanteV2.dto.MessageDto;
import com.pfe.isanteV2.repository.MessageRepository;
import com.pfe.isanteV2.repository.PatientRepository;
import com.pfe.isanteV2.repository.StaffRepository;
import com.pfe.isanteV2.service.interfaces.IMessageService;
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
public class MessageService implements IMessageService {
    final PatientRepository patientRepository;
    final StaffRepository staffRepository;
    final MessageRepository repo;
    @Override
    public Message sendMessage(MessageDto messageDto) {
        Patient patient = patientRepository.findById(messageDto.getPatient());
        Staff staff = staffRepository.findById(messageDto.getStaff());
        Message message = Message.builder().recever(patient).sender(staff).msg(messageDto.getMsg()).build();
        return repo.save(message);
    }

    @Override
    public List<Message> getAllMessagePatient(long idPatient) {
        Patient patient = patientRepository.findById(idPatient);
        return repo.findAllByRecever(patient);
    }
}
