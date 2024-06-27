package com.business.cosmy.entity;

import java.math.BigInteger;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name="CM_PRODUCT_IMAGES")
@Data 
public class ProductImages {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="IMAGE_ID")
    private BigInteger imageId;

    // @Column(name="PRODUCT_ID")
    // private BigInteger productId;

    @Column(name="IMAGE_NO")
    private Integer imageNo;

    @Column(name = "FILE_NAME")
    private String fileName;

    @Column(name="FILE_PATH")
    private String filePath;

    @Column(name = "FLAG_DEL")
    private String flagDel;

    @Column(name = "IMAGE_HEAD")
    private Integer imageHead;

    @Column(name = "COLOR_CODE")
    private String colorCode;

    @Column(name = "HEX_COLOR_CODE")
    private String hexColorCode;

    // @ManyToOne(fetch = FetchType.LAZY, optional = false)
    // @JoinColumn(name = "productId", nullable = false)
    // @OnDelete(action = OnDeleteAction.CASCADE)
    // private Products products;
}
