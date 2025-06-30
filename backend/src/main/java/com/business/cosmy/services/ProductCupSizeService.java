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

@Service
public class ProductCupSizeService {
    
    @Autowired
    private ProductRepositoryJdbc productRepositoryJdbc;
    
    @Autowired
    private ProductRepository productRepository;
    
    public List<StockDTO> findTotalStockByProductId(BigInteger productId, String colorCode) {

        List<StockDTO> dtStockTotal = productRepositoryJdbc.findTotalStock(productId, colorCode);

        return dtStockTotal;
    }




}
