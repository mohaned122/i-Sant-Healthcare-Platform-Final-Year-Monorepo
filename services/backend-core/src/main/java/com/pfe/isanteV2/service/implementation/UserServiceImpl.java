package com.pfe.isanteV2.service.implementation;


import com.pfe.isanteV2.repository.UserRepository;
import com.pfe.isanteV2.service.interfaces.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    @Override
    public UserDetailsService userDetailsService() {
        return new UserDetailsService() {
            @Override
            public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
                if(userRepository.findByEmail(username) == null){
                    throw new UsernameNotFoundException("User not found");
                }
                return userRepository.findByEmail(username);

            }
        };
    }
}
