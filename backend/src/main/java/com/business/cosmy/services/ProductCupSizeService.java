package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ProductCupsizeDTO;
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
        List<ProductCupsizeDTO> response = new ArrayList<>();
        List<ProductCupsizeDTO> dtProduct = productRepositoryJdbc.findStockQtyCupSize(productId, colorCode);
        Products pd = productRepository.findProductByProductId(productId);
        
        for (ProductCupsizeDTO dt : dtProduct) {
            ProductCupsizeDTO dtProductCupSize = new ProductCupsizeDTO();
            
            TwcMaterialAllDTO price = twcMaterialRepositoryJdbc.findMaterialByItemCodeAndCupAndSizeAndColor(
                    pd.getProductName(), dt.getCupSap(), dt.getSizeSap(), colorCode);
            
            dtProductCupSize.setProductId(productId);
            dtProductCupSize.setCupSizeId(dt.getCupSizeId());
            dtProductCupSize.setCup(dt.getCup());
            dtProductCupSize.setCupSap(dt.getCupSap());
            dtProductCupSize.setSize(dt.getSize());
            dtProductCupSize.setSizeSap(dt.getSizeSap());
            dtProductCupSize.setColorCode(colorCode);
            dtProductCupSize.setStockQtyBgk5(dt.getStockQtyBgk5());
            dtProductCupSize.setReqQtyTotal(dt.getReqQtyTotal());
            dtProductCupSize.setStockQtyTotal(dt.getStockQtyTotal());
            
            double retailSale = Optional.ofNullable(price.getRetailSale()).orElse(0.0);
            dtProductCupSize.setPrice(retailSale * 1.07);
            
            response.add(dtProductCupSize);
        }
        
        return response;
    }

}
