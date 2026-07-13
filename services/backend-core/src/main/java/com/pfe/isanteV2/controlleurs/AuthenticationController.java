package com.pfe.isanteV2.controlleurs;

import com.pfe.isanteV2.Entities.Users.User;
import com.pfe.isanteV2.dto.SignUpRequest;
import com.pfe.isanteV2.dto.SingninRequest;
import com.pfe.isanteV2.dto.response.JwtAuthenticationResponse;
import com.pfe.isanteV2.service.interfaces.AuthenticationService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.websocket.server.PathParam;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@CrossOrigin
@Validated
public class AuthenticationController {
    private final AuthenticationService authenticationService;
    @PostMapping("/signup")
    public ResponseEntity<JwtAuthenticationResponse> signup(@Valid @RequestBody SignUpRequest request) {
        return ResponseEntity.ok(authenticationService.SignUp(request));
    }

    @PostMapping("/signin")
    public ResponseEntity<JwtAuthenticationResponse> signin(@RequestBody SingninRequest request, HttpServletResponse response) {
        JwtAuthenticationResponse jwtResponse = authenticationService.SignIn(request);
        if(jwtResponse != null && jwtResponse.getToken() != null){
            // Set the token in the response header
            // Set the token in the response header
            response.setHeader("Access-Control-Expose-Headers", "Authorization");
            response.setHeader("Access-Control-Allow-Headers", "Authorization, X-Pingother, Origin, X-Requested-with, Content-Type, Accept, X-Custom-header");
            response.setHeader("Authorization", "Bearer " + jwtResponse.getToken());
            // Return a response with user details in the body
            JSONObject responseBody = new JSONObject();
            responseBody.put("userID", jwtResponse.getId());
            responseBody.put("role", jwtResponse.getRole());
            return ResponseEntity.ok(jwtResponse);
        }else{
            return ResponseEntity.badRequest().body(jwtResponse); // Assuming jwtResponse can be null
        }
    }

    @GetMapping("/verifyEmail/{token}")
    public User verifyEmail(@PathVariable("token") String token) throws Exception {
        return authenticationService.validateToken(token);
    }

    @PostMapping("sendPasswordChange/{email}")
    public String sendPassToken(@PathVariable String email){
        return authenticationService.sendPasswordValidation(email);
    }
    @PostMapping("modificationPassword")
    public String changePassword(@RequestParam String pass,@RequestParam String token) throws Exception {
        return authenticationService.changePassword(pass,token);
    }
}
