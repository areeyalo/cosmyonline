package com.business.cosmy.services;

import java.security.SecureRandom;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Calendar;
import java.util.Properties;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.ResetPassword;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.repositories.AuthenRepository;

import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {
    private JavaMailSender mailSender;
    private TemplateEngine templateEngine;

    private JavaMailSender javaMailSender;
    private SecureRandom random = new SecureRandom();

    @Autowired
    AuthenRepository authenRepository;

    @Autowired
    ResetPasswordService resetPasswordService;

    @Autowired
    HashingService hashingService;

    @Autowired
    public EmailService(JavaMailSender mailSender, TemplateEngine templateEngine) {
        this.mailSender = mailSender;
        this.templateEngine = templateEngine;
    }

    // Send Forgot Password
    public String checkForgotPassword(String email) throws ResourceNotFoundException {
        try {
            // find valid email
            Customers users = authenRepository.findByEmailAndFlagDel(email, "0").get(0);
            String email_ = users.getEmail();
            if (email_ != null) {
                // get & set random number
                String randomNumber = getRandomNumberString();
                Context context = new Context();
                context.setVariable("randomNumberStr", randomNumber);

                SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

                Calendar calendar = Calendar.getInstance();
                calendar.add(Calendar.MINUTE, 10);
                String expiredDateStr = dateFormat.format(calendar.getTime());
                LocalDateTime expiredDate = LocalDateTime.parse(expiredDateStr, formatter);

                Calendar calendarCurrent = Calendar.getInstance();
                String currentDateStr = dateFormat.format(calendarCurrent.getTime());
                LocalDateTime currentDate = LocalDateTime.parse(currentDateStr, formatter);

                // insert to temp reset password
                ResetPassword pwd = new ResetPassword();
                pwd.setEmail(email_);
                pwd.setRandomCode(randomNumber);
                pwd.setStartDate(currentDate);
                pwd.setExpiredDate(expiredDate);

                resetPasswordService.insertResetPasswordData(pwd);
                // start send mail
                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

                helper.setTo(email);
                helper.setFrom("b2bsupport@wacoal.co.th");

                helper.setSubject("Cosmy Online: Reset Password");
                String htmlContent = templateEngine.process("email-template.html", context);
                helper.setText(htmlContent, true);
                mailSender.send(message);
                return "Mail Sent Successfully...";
            } else {
                throw new ResourceNotFoundException("Email Not Found: ", HttpStatus.NOT_FOUND);
            }

        } catch (Exception e) {
            throw new ResourceNotFoundException("Error Send Email: " + e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // Mail server properties
    public JavaMailSender getJavaMailSender() {
        JavaMailSenderImpl mailSender = new JavaMailSenderImpl();
        String springMailHost = System.getenv("spring.mail.host");
        mailSender.setHost(springMailHost);
        mailSender.setPort(25);

        mailSender.setUsername("b2bsupport@wacoal.co.th");
        mailSender.setPassword("b2bsupport@1");

        Properties props = mailSender.getJavaMailProperties();
        props.put("mail.transport.protocol", "smtp");
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.debug", "true");

        return mailSender;
    }

    public String getRandomNumberString() {
        // It will generate 6 digit random Number.
        // from 0 to 999999
        // Random rnd = new Random();
        //SecureRandom rnd = new SecureRandom(); // Compliant for security-sensitive use cases
        int number = random.nextInt(999999);

        // this will convert any number sequence into 6 character.
        return String.format("%06d", number);
    }
}
