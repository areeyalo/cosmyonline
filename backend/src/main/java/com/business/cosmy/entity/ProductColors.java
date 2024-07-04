package com.business.cosmy.entity;

import java.math.BigInteger;

import org.hibernate.annotations.FilterDef;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "CM_MAS_COLORS")
@Data
@FilterDef(name="filterFlagColor", defaultCondition="FLAG_DEL = '0'")
public class ProductColors {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "COLOR_ID")
    private BigInteger Id;

    @Column(name="PRODUCT_ID")
    private BigInteger productId;

    @Column(name="COLOR_CODE")
    private String colorCode;

    @Column(name="COLOR_SAP")
    private String colorSap;

    @Column(name="COLOR_DESC")
    private String colorDesc;

    @Column(name="HEX_COLOR_CODE")
    private String hexColorCode;

    @Column(name="FLAG_DEL")
    private String flagDel;

    
}
