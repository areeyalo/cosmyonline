package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.StockDTO;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;

@Service
public class ProductCupSizeService {
    
    @Autowired
    private ProductRepositoryJdbc productRepositoryJdbc;
    

    public List<StockDTO> findTotalStockByProductId(BigInteger productId, String colorCode) {

        List<StockDTO> dtStockTotal = productRepositoryJdbc.findTotalStock(productId, colorCode);
        for(StockDTO  dt : dtStockTotal) {
        int leftQty = (dt.getLeftQty() == 0) ? dt.getStockQtyBgk5() : dt.getLeftQty();
        dt.setStockQtyBgk5(leftQty);
        }
        
        return dtStockTotal;
    }




}
