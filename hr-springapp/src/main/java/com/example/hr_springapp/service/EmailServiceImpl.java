package com.example.hr_springapp.service;

import com.example.hr_springapp.model.EmailRequest;
import com.example.hr_springapp.model.User;
import com.example.hr_springapp.repository.UserRepo;
import com.sendgrid.Method;
import com.sendgrid.Request;
import com.sendgrid.SendGrid;
import com.sendgrid.helpers.mail.Mail;
import com.sendgrid.helpers.mail.objects.Content;
import com.sendgrid.helpers.mail.objects.Email;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;


import java.io.IOException;
import java.security.SecureRandom;
import java.util.Optional;

@Service
public class EmailServiceImpl implements EmailService {

    private final UserRepo userRepo;

    @Value("${spring.sendgrid.api-key}")
    private String sendGridApiKey;

    @Value("${spring.sendgrid.from.email}")
    private String from;

    private static final SecureRandom RANDOM = new SecureRandom();

    @Autowired
    public EmailServiceImpl(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    private void sendSendGridEmail(String to, String subject, String body) throws IOException {
        Email fromEmail = new Email(from);
        Email toEmail = new Email(to);
        Content content = new Content("text/plain", body);
        Mail mail = new Mail(fromEmail, subject, toEmail, content);

        SendGrid sg = new SendGrid(sendGridApiKey);
        Request request = new Request();
        request.setMethod(Method.POST);
        request.setEndpoint("mail/send");
        request.setBody(mail.build());

        sg.api(request);  // This actually sends the email
    }


    @Override
    public void sendEmail(EmailRequest emailRequest) {
        try {
            sendSendGridEmail(emailRequest.getTo(), emailRequest.getSubject(), emailRequest.getText());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public String sendSimpleOtp(String to) {
        try {
            int randnom = 100000 + RANDOM.nextInt(900000);
            String otp = String.valueOf(randnom);
            String text = "Your OTP is " + otp;
            sendSendGridEmail(to, "Verify your email address", text);
            return otp;
        } catch (Exception e) {
            System.out.println("Error: ");
            e.printStackTrace();
            return null;
        }
    }


    public boolean activateAccount(int userId) {
        Optional<User> user = userRepo.findById(userId);
        if (user.isPresent()) {
            User userStatus = user.get();
            userStatus.setAccountStatus(true);
            userRepo.save(userStatus);
            return true;
        }
        return false;
    }


    @Override
    public void sendEmployeeCredentials(String toEmail, String employeeName, String password) {
        try {
            String subject = "Your Employee Login Credentials";
            String text = "Hello " + employeeName + ",\n\n" +
                    "Your account has been created by Admin.\n" +
                    "Email: " + toEmail + "\n" +
                    "Password: " + password + "\n\n" +
                    "Please log in and change your password after first login.";

            sendSendGridEmail(toEmail,subject,text);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


}