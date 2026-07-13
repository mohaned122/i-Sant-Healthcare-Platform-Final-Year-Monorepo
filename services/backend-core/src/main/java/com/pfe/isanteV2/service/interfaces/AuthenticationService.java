package com.pfe.isanteV2.service.interfaces;


import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.dto.SignUpRequest;
import com.pfe.isanteV2.dto.SingninRequest;
import com.pfe.isanteV2.dto.response.JwtAuthenticationResponse;

public interface AuthenticationService {

    JwtAuthenticationResponse SignUp(SignUpRequest request);
    JwtAuthenticationResponse SignIn(SingninRequest request);
    User validateToken(String code) throws Exception;
    String sendPasswordValidation(String email);
    String changePassword(String pass,String Token) throws Exception;
}
