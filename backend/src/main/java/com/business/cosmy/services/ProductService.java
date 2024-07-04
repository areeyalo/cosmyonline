package com.business.cosmy.services;

import java.math.BigInteger;
import java.security.Permission;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.List;

import org.checkerframework.checker.units.qual.A;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.ProductColors;
import com.business.cosmy.entity.Products;
import com.business.cosmy.repositories.ProductColorsRepository;
import com.business.cosmy.repositories.ProductRepository;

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
        } else {
            pagedResult = productRepository.findAllByFlagDel(flag_del,
                    paging);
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

    public List<ProductColors> getProductColors (BigInteger productId){
        return productColorsRepository.findByProductIdAndFlagDel(productId,"0");
    }

}
