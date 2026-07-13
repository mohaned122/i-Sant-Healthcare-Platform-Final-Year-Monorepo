package com.pfe.isanteV2.service.implementation;


import com.pfe.isanteV2.Entities.Role;
import com.pfe.isanteV2.Entities.Users.Admin;
import com.pfe.isanteV2.Entities.Users.Patient;
import com.pfe.isanteV2.Entities.Users.Staff;
import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.Entities.VerificationToken;
import com.pfe.isanteV2.Entities.validation;
import com.pfe.isanteV2.dto.SignUpRequest;
import com.pfe.isanteV2.dto.SingninRequest;
import com.pfe.isanteV2.dto.response.JwtAuthenticationResponse;
import com.pfe.isanteV2.repository.*;
import com.pfe.isanteV2.service.interfaces.AuthenticationService;
import com.pfe.isanteV2.service.interfaces.EmailSender;
import com.pfe.isanteV2.service.interfaces.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Calendar;
import java.util.Date;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final PatientRepository patientRepository;
    private final AdminRepository adminRepository;
    private final StaffRepository staffRepository;
    private final VerificationTokenRepository verificationTokenRepo;
    private final EmailSender emailSender;
    private final ValidationRepository validationRepo;

    @Override
    public JwtAuthenticationResponse SignUp(SignUpRequest request) {
        if(request.getRole() == Role.ADMIN){
            var user= Admin.builder().nom(request.getFirstName()).prenom(request.getLastName())
                    .email(request.getEmail()).sal(2000).cin(request.getCin())
                    .tel(request.getTel()).dateNaissance(request.getDateNaissance()).adresse(request.getAdress())
                    .sexe(request.getGenre()).enable(true).sal(request.getSal()).startWork(new Date()).pass(passwordEncoder.encode(request.getPassword())).role(Role.ADMIN).build();
            adminRepository.save(user);
            var jwt=jwtService.generateToken(user);
            return JwtAuthenticationResponse.builder().token(jwt).role(user.getRole().name()).id(user.getId()).build();
        }

       if(request.getRole() == Role.PATIENT){
           var user= Patient.builder().enable(false).nom(request.getFirstName()).prenom(request.getLastName()).email(request.getEmail())
                   .cin(request.getCin()).tel(request.getTel()).dateNaissance(request.getDateNaissance()).adresse(request.getAdress())
                   .groupeSanguin(request.getGroupeSanguin()).taille(request.getTaille()).poids(request.getPoids()).sexe(request.getGenre()).pass(passwordEncoder.encode(request.getPassword())).role(Role.PATIENT).build();
           patientRepository.save(user);
           String code = this.generateCode();
           VerificationToken token = new VerificationToken(code, user);
           verificationTokenRepo.save(token);
           //envoyer mail
           sendEmailUser(user,token.getToken());
           var jwt=jwtService.generateToken(user);
           return JwtAuthenticationResponse.builder().token(jwt).role(user.getRole().name()).id(user.getId()).build();
       }
       else{
           var user= Staff.builder().enable(false).nom(request.getFirstName()).prenom(request.getLastName()).email(request.getEmail())
                   .cin(request.getCin()).cnam(request.getCnam()).certification(request.getCertification()).speciality(request.getSpeciality()).num_bereau_ordre(request.getNum_bereau_ordre()).tel(request.getTel()).dateNaissance(request.getDateNaissance()).adresse(request.getAdress())
                   .sexe(request.getGenre()).pass(passwordEncoder.encode(request.getPassword())).role(Role.DOCTOR).build();
           staffRepository.save(user);
           var jwt=jwtService.generateToken(user);
           return JwtAuthenticationResponse.builder().token(jwt).role(user.getRole().name()).id(user.getId()).build();
       }

    }

    @Override
    public JwtAuthenticationResponse SignIn(SingninRequest request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        var user = userRepository.findByEmail(request.getEmail());
        if(userRepository.findByEmail(request.getEmail()) == null){
            throw new UsernameNotFoundException("User not found");
        }
        var jwt = jwtService.generateToken(user);
        return JwtAuthenticationResponse.builder().role(user.getRole().name()).id(user.getId()).token(jwt).build();
    }

    @Override
    public User validateToken(String code) throws Exception {
        VerificationToken token = verificationTokenRepo.findByToken(code);
        if(token == null){
            throw new Exception("Invalid Token");
        }

        User user = token.getUser();
        Calendar calendar = Calendar.getInstance();
        if ((token.getExpirationTime().getTime() - calendar.getTime().getTime()) <= 0){
            verificationTokenRepo.delete(token);
            throw new Exception("expired Token");
        }
        user.setEnable(true);
        userRepository.save(user);
        return user;
    }

    public String generateCode() {
        Random random = new Random();
        Integer code = 100000 + random.nextInt(900000);

        return code.toString();
    }
    public void sendEmailUser(User u, String code) {
        String emailBody ="Bonjour "+ "<h1>"+u.getNom() +" "+u.getPrenom() +"</h1>" +
                " Votre code de validation est "+"<h1>"+code+"</h1>";
        emailSender.sendEmail(u.getEmail(), emailBody);
    }

    @Override
    public String sendPasswordValidation(String email){
        var user = userRepository.findByEmail(email);
        String code = this.generateCode();
        validation token = new validation(code, user);
        validationRepo.save(token);
        //envoyer mail
        sendEmailUser(user,token.getToken());
        return code;
    }

    @Override
    public String changePassword(String pass, String Token) throws Exception {
        validation token = validationRepo.findByToken(Token);
        if(token == null){
            throw new Exception("Invalid Token");
        }
        User user = token.getUser();
        Calendar calendar = Calendar.getInstance();

        if ((token.getExpirationTime().getTime() - calendar.getTime().getTime()) <= 0){
            validationRepo.delete(token);
            throw new Exception("expired Token");
        }
        user.setPass(passwordEncoder.encode(pass));
        userRepository.save(user);
        validationRepo.delete(token);
        return pass;
    }

}
