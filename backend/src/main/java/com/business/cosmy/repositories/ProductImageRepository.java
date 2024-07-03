package com.business.cosmy.repositories;

import java.math.BigInteger;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ProductImages;

public interface ProductImageRepository extends JpaRepository<ProductImages, BigInteger> {

	ProductImages findByProductIdAndImageHeadAndColorCode(BigInteger productId, int i, String color);

}
