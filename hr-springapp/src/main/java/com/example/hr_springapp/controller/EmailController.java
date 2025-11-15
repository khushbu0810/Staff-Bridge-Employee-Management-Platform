package com.example.hr_springapp.controller;

import com.example.hr_springapp.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/email")
public class EmailController {
    private final EmailService emailService;

    @Autowired
    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @GetMapping("/test")
    public String sendTestEmail() {
        String to = "8307734061k@gmail.com";
        String otp = emailService.sendSimpleOtp(to);
        if (otp != null) {
            return "Email sent! OTP: " + otp;
        } else {
            return "Failed to send email.";
        }
    }


    @PostMapping("/otp")
    public ResponseEntity<String> sendEmailOtp(@RequestBody String to) {
        String otp = emailService.sendSimpleOtp(to);
        if (otp == null) {
            return ResponseEntity.status(500).build();
        }
        return ResponseEntity.status(200).body(otp);

    }



    @PutMapping("/verified/{userId}")
    public ResponseEntity<Map<String, String>> otpVerified(@PathVariable int userId) {
        if (!emailService.activateAccount(userId)) {
            return ResponseEntity.status(500).body(Map.of("status", "Activation Failed"));
        }
        return ResponseEntity.ok(Map.of("status", "Account Activated"));
    }

}