package com.business.cosmy.entity;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.time.LocalDateTime;
import java.util.List;

import org.hibernate.annotations.Filter;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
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

    @Column(name = "PRICE_EXCVAT")
    private BigDecimal priceExcVat;

    @Column(name = "PRICE_INCVAT")
    private BigDecimal priceIncVat;

    @Column(name="CURRENCY")
    private String currency;

    @Column(name="CURRENCY_CODE")
    private String currencyCode;

    @Column(name = "PRODUCT_TYPE_ID")
    private Integer productTypeId;

    @Column(name = "CREATED_ON")
    private LocalDateTime createdOn;
    
    @Column(name = "CREATED_BY")
    private String createdBy;

    @Column(name = "FLAG_DEL")
    private String flagDel;
    
    @Column(name = "CREATED_PRICE_ON")
    private LocalDateTime createdPriceOn;
    
    @Column(name = "CREATED_PRICE_BY")
    private String createdPriceBy;
    
    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "PRODUCT_ID", referencedColumnName = "PRODUCT_ID")
    @Filter(name="filterFlag")
    private List<ProductImages> productImages;

    @ManyToOne
    @JoinColumn(name = "PRODUCT_TYPE_ID", referencedColumnName = "PRODUCT_TYPE_ID", insertable = false, updatable = false)
    private ProductType productType;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "PRODUCT_ID", referencedColumnName = "PRODUCT_ID")
    private List<ProductCupSize> productCupSize;
    
}
