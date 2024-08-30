package com.business.cosmy.entity;

import java.time.LocalDateTime;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "CM_MAS_CUSTOMER_PROFILES")
@Data
public class Profile {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="PROFILE_ID")
    private Integer profileId;

    @Column(name="CUST_ID")
    private Integer custId;

    @Column(name = "COMPANY_CODE", insertable = false, updatable = false)
    private String companyCode;

    @Column(name="CUST_NAME")
    private String custName;

    @Column(name="CUST_SURNAME")
    private String custSurname;

    @Column(name="CUST_NAME_EN")
    private String custNameEn;

    @Column(name="CUST_SURNAME_EN")
    private String custSurnameEn;

    @Column(name="ROLE")
    private String role;

    @Column(name="FLAG_DEL")
    private String flagDel;

    @Column(name="CREATED_ON")
    private LocalDateTime createdOn;

    @Column(name="CREATED_BY")
    private String createdBy;

    @Column(name="UPDATED_ON")
    private LocalDateTime updatedOn;

    @Column(name="UPDATED_BY")
    private String updatedBy;
    
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "COMPANY_CODE", referencedColumnName = "COMPANY_CODE")
    private Company companyHead;

    @Column(name="LOCATION")
    private String location;
    
    @Column(name="PHONE_NO")
    private String phoneNo;

    @Column(name="COMPANY_CODE_MEMBER", insertable = false, updatable = false)
    private String companyCodeMember;
    
    @Column(name="DISTRICT")
    private String district;
    
    @Column(name="PROVINCE")
    private String province;
    
    @Column(name="POSTCODE")
    private String postCode;
    
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "COMPANY_CODE_MEMBER", referencedColumnName = "COMPANY_CODE")
    private Company companyMember;
}
