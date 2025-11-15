package com.example.hr_springapp.service;

import com.example.hr_springapp.model.EmailRequest;

public interface EmailService {
    void sendEmail(EmailRequest emailRequest);

    String sendSimpleOtp(String to);
    boolean activateAccount(int userId);

    void sendEmployeeCredentials(String toEmail, String employeeName, String password);
}
