package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;

@Service
public class ProductCupSizeService {
    
    @Autowired
    ProductRepositoryJdbc productRepositoryJdbc;
    
    public List<ProductCupsizeDTO> findTotalStockByProductId(BigInteger productId,String colorCode){
    	return productRepositoryJdbc.findByProductIdAndColorCode(productId,colorCode);
    }
}
