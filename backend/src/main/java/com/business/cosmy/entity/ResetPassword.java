package com.business.cosmy.entity;

import java.math.BigInteger;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "TEMP_RESET_PASSWORD")
@Data
public class ResetPassword {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "RESET_ID")
    private Integer resetId;

    @Column(name = "EMAIL")
    private String email;

    @Column(name = "RANDOM_CODE")
    private String randomCode;

    @Column(name = "START_DATE")
    private LocalDateTime startDate;

    @Column(name = "EXPIRED_DATE")
    private LocalDateTime expiredDate;

}
