package com.business.cosmy.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "CM_PROFILE")
@Data
public class Profile {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="PROFILE_ID")
    private Integer profileId;

    @Column(name="CUST_ID")
    private Integer custId;

    @Column(name="NAME_EN")
    private String nameEn;

    @Column(name="SURNAME_EN")
    private String surNameEn;

    @Column(name="PHONE_NO")
    private String phoneNo;
    
    @Column(name="LOCATION")
    private String location;
}
