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
@Table(name="CM_MAS_PRODUCT_TYPE")
@Data
@FilterDef(name="filterFlag", defaultCondition="FLAG_DEL = '0'")
public class ProductType {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PRODUCT_TYPE_ID")
    private Integer productTypeId;

    @Column(name = "PRODUCT_TYPE_NAME")
    private String productTypeName;

    @Column(name = "PRODUCT_TYPE_DESC")
    private String productTypeDesc;

    @Column(name = "FLAG_DEL")
    private String flagDel;

}


