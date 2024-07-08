package com.business.cosmy.repositories;

import java.math.BigInteger;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ProductColors;

public interface ProductColorsRepository extends JpaRepository<ProductColors, BigInteger> {

    List<ProductColors> findByProductIdAndFlagDel(BigInteger productId, String flagDel);

}
