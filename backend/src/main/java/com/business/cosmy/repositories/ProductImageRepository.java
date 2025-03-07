package com.business.cosmy.repositories;

import java.math.BigInteger;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ProductImages;

public interface ProductImageRepository extends JpaRepository<ProductImages, BigInteger> {

    ProductImages findByProductIdAndImageHeadAndColorCode(BigInteger productId, Integer imageHead, String colorCode);

    List<ProductImages> findListByProductIdAndImageHeadAndColorCode(BigInteger productId, Integer imageHead, String colorCode);
    
    List<ProductImages> findByProductIdAndImageHead(BigInteger productId, Integer imageHead);
}
