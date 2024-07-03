package com.business.cosmy.repositories;

import java.math.BigInteger;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ProductCupSize;


public interface ProductCupSizeRepository extends JpaRepository<ProductCupSize, BigInteger>{
    
    List<ProductCupSize> findAllByProductId(BigInteger productId);
    List<ProductCupSize> findAllByProductIdAndFlagDel(BigInteger productId, String flagDel);
    ProductCupSize findByProductIdAndCupAndSize(BigInteger productId, String cup, String size);
}
