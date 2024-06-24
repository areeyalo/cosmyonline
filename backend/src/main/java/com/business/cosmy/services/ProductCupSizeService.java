package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.repositories.ProductCupSizeRepository;

@Service
public class ProductCupSizeService {

    @Autowired
    ProductCupSizeRepository productCupSizeRepository;

    public List<ProductCupSize> findAllByProductId(BigInteger productId){
        return productCupSizeRepository.findAllByProductId(productId);
    }    
    
    public List<ProductCupSize> findAllByProductIdAndFlagDel(BigInteger productId, String flagDel){
        return productCupSizeRepository.findAllByProductIdAndFlagDel(productId, flagDel);
    }
}
