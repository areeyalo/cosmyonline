package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;
import com.business.cosmy.entity.Products;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;
import com.business.cosmy.secondEntity.TwcMaterialAllDTO;
import com.business.cosmy.secondRepositories.jdbc.TwcMaterialRepositoryJdbc;

@Service
public class ProductCupSizeService {
    
    @Autowired
    private ProductRepositoryJdbc productRepositoryJdbc;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private TwcMaterialRepositoryJdbc twcMaterialRepositoryJdbc;
    
    public List<ProductCupsizeDTO> findTotalStockByProductId(BigInteger productId, String colorCode) {

        List<StockDTO> dtStockTotal = productRepositoryJdbc.findTotalStock(productId, colorCode);

        String productName = Optional.ofNullable(productRepository.findProductByProductId(productId))
            .map(Products::getProductName)
            .orElse("");

        Map<String, TwcMaterialAllDTO> priceCache = new ConcurrentHashMap<>();

        return dtStockTotal.stream().map(dt -> {
            String key = dt.getCupSap() + "-" + dt.getSizeSap() + "-" + colorCode;

            TwcMaterialAllDTO price = priceCache.computeIfAbsent(key, k -> 
                twcMaterialRepositoryJdbc.findMaterialByItemCodeAndCupAndSizeAndColor(
                    productName, dt.getCupSap(), dt.getSizeSap(), colorCode
                ).orElse(null) 
            );

            double retailSale = Optional.ofNullable(price).map(TwcMaterialAllDTO::getRetailSale).orElse(0.0);

            if (retailSale <= 0) {
                return null;
            }

            int leftQty = (dt.getLeftQty() == 0) ? dt.getStockQtyBgk5() : dt.getLeftQty();
            
            return new ProductCupsizeDTO(
                dt.getCupSizeId(), productId, dt.getCup(), dt.getCupSap(),
                dt.getSize(), dt.getSizeSap(), colorCode, dt.getStockQtyBgk5(),
                leftQty, retailSale
            );
        })
        .filter(Objects::nonNull)
        .collect(Collectors.toList());
    }




}
