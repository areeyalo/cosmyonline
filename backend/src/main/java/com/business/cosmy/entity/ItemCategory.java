package com.business.cosmy.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name= "CM_ITEM_CATEGORY")
@Data
public class ItemCategory {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name="CAT_ID")
    private Integer Id;

    @Column(name="CAT_NAME")
    private String catName;

    @Column(name="CAT_DESC")
    private String catDesc;

    @Column(name="FLAG_DEL")
    private String flagDel;

}
