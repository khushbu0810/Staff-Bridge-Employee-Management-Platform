package com.example.hr_springapp.config;
import com.example.hr_springapp.model.User;
import lombok.Getter;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

public class UserPrinciple implements UserDetails {
    private final String username;
    @Getter
    private final int id; // <-- add this
    private final String password;
    private final boolean accountStatus;
    private final Collection<? extends GrantedAuthority> authorities;

    public UserPrinciple(User user) {
        username=user.getEmail();
        password=user.getPassword();
        accountStatus=user.getAccountStatus();
        authorities= Collections.singletonList(new SimpleGrantedAuthority("ROLE_"+user.getUserRole()));
        this.id = user.getUserId();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return authorities;
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        if(!accountStatus){
            throw new LockedException("Account is locked");
        }
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
