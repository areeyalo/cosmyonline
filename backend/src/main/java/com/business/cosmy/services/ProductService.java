package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ProductColorDTO;
import com.business.cosmy.entity.ColorHex;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.repositories.ColorHexRepository;
import com.business.cosmy.repositories.ProductColorsRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;
import com.business.cosmy.secondEntity.TwcMaterialAllDTO;
import com.business.cosmy.secondRepositories.jdbc.TwcMaterialRepositoryJdbc;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

@Service
public class ProductService {
    @Autowired
    ProductRepository productRepository;

    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    ProductColorsRepository productColorsRepository;
    
    @Autowired
    private TwcMaterialRepositoryJdbc twcMaterialRepositoryJdbc;
    
    @Autowired
    private ProductImageRepository productImageRepository;
    
    @Autowired
    ProductRepositoryJdbc productRepositoryJdbc;
    
    @Autowired
    ColorHexRepository colorHexRepository;

    public List<Products> getAllProducts(String flag_del, Integer productGroupId, Integer pageNo, Integer pageSize,
            String sortBy) {
        Pageable paging = PageRequest.of(pageNo, pageSize, Sort.by(sortBy));
        List<Products> pagedResult = new ArrayList<Products>();
        //enable product image flag = 0 only
        Session session = entityManager.unwrap(Session.class);
        session.enableFilter("filterFlag");
        session.enableFilter("filterFlagColor");
        
        if (productGroupId != null) {
            pagedResult = productRepository.findAllByFlagDelAndProductTypeId(flag_del, productGroupId, paging);
            for(Products pd :pagedResult) {	  		 
            	TwcMaterialAllDTO matetial = twcMaterialRepositoryJdbc.findMaterialByItemCode(pd.getProductName());
            	if(matetial != null) {
            		pd.setMaterial(matetial);
            	}else {
            	pd.setMaterial(null);
            	}
            }
        } else {
            pagedResult = productRepository.findAllByFlagDel(flag_del,
                    paging);
            for(Products pd :pagedResult) {	  		 
            	TwcMaterialAllDTO matetial = twcMaterialRepositoryJdbc.findMaterialByItemCode(pd.getProductName());
            	pd.setMaterial(matetial);
            }
        }

        if (pagedResult.size() > 0) {
            return pagedResult;
        } else {
            return new ArrayList<Products>();
        }
    }

    public Integer countTotal(String flag_del) {
        Integer totalRow = 0;
        totalRow = productRepository.findByFlagDel(flag_del).size();
        return totalRow;
    }

    public Integer countTotalbyProductTypeId(String flag_del, Integer productGroupId) {
        Integer totalRow = 0;
        // totalRow = productRepository.findByFlagDel(flag_del).size();
        totalRow = productRepository.findByFlagDelAndProductTypeId(flag_del, productGroupId).size();
        return totalRow;
    }

    public Products findProductByProductId(BigInteger productId){
        Products product = productRepository.findProductByProductId(productId);
        return product;
    }

    public List<ProductColorDTO> getProductColors(BigInteger productId) {
        List<ProductColorDTO> response = new ArrayList<>();
        List<ProductColorDTO> product = productRepositoryJdbc.findProductMaster(productId);
        
        for (ProductColorDTO dbProduct : product) {
            TwcMaterialAllDTO colorCodeList = twcMaterialRepositoryJdbc.findColorByItemCodeAndColorCode(
                dbProduct.getProductName(), dbProduct.getColorSap()
            );
             if(colorCodeList != null) {
                ColorHex hexColorCode = colorHexRepository.findColorHexByColorCode(
                   colorCodeList.getColorCode()
                );

                if (hexColorCode != null) { 
                    ProductColorDTO res = new ProductColorDTO();
                    res.setColorCode(colorCodeList.getColorCode());
                    res.setHexColorCode(hexColorCode.getColorCodeHex());

                    response.add(res);
                }  
             }
        }
        return response;
    }


    public List<ProductImages> getColorInProductImgByProductIdAndProductHead (BigInteger productId){
        return productImageRepository.findByProductIdAndImageHead(productId,1);
    }
}
