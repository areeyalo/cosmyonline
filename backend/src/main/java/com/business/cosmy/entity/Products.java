package com.business.cosmy.entity;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.security.Timestamp;
import java.sql.Date;
import java.text.DecimalFormat;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

import org.hibernate.annotations.Filter;
import org.hibernate.annotations.FilterDef;
import org.hibernate.annotations.JavaType;
import org.hibernate.annotations.ParamDef;
import org.hibernate.annotations.Where;
import org.springframework.format.annotation.DateTimeFormat;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "CM_MAS_PRODUCTS")
@Data
public class Products {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PRODUCT_ID")
    private BigInteger productId;

    @Column(name = "PRODUCT_NAME")
    private String productName;

    @Column(name = "PRODUCT_DESC")
    private String productDesc;

    @Column(name = "MIN_PRICE")
    private BigDecimal minPrice;

    @Column(name = "MAX_PRICE")
    private BigDecimal maxPrice;

    @Column(name="CURRENCY")
    private String currency;

    @Column(name="CURRENCY_CODE")
    private String currencyCode;


    @Column(name = "PRODUCT_TYPE_ID")
    private Integer productTypeId;

    @Column(name = "CREATED_ON")
    private LocalDateTime createdOn;

    @Column(name = "FLAG_DEL")
    private String flagDel;

    
    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "PRODUCT_ID", referencedColumnName = "PRODUCT_ID")
    @Filter(name="filterFlag")
    private List<ProductImages> productImages;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "PRODUCT_TYPE_ID", referencedColumnName = "PRODUCT_TYPE_ID")
    private List<ProductType> productType;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "PRODUCT_ID", referencedColumnName = "PRODUCT_ID")
    private List<ProductCupSize> productCupSize;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "PRODUCT_ID", referencedColumnName = "PRODUCT_ID")
    @Filter(name="filterFlagColor")
    private List<ProductColors> productColors;
}
