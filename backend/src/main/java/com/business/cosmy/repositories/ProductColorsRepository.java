package com.business.cosmy.repositories;

import java.math.BigInteger;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ProductColors;

public interface ProductColorsRepository extends JpaRepository<ProductColors, BigInteger> {

}
