package com.business.cosmy.repositories;

import java.math.BigInteger;
import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.PagingAndSortingRepository;

import com.business.cosmy.entity.Products;

public interface ProductRepository extends PagingAndSortingRepository<Products, BigInteger>{

    List<Products> findAllByFlagDel(String flag_del, Pageable pageable);
    List<Products> findAllByFlagDelAndProductTypeId(String flagDel, Integer productTypeId, Pageable pageable);
    List<Products> findByFlagDelAndProductTypeId(String flagDel, Integer productTypeId);
    List<Products> findByFlagDelAndProductTypeIdAndProductNameContainingIgnoreCase(String flagDel, Integer productTypeId, String keyword);
    List<Products> findByFlagDel(String flagDel);
    Products findProductByProductId(BigInteger productId);
    List<Products> findByProductName(String productName);
    List<Products> findByFlagDelAndProductTypeIdAndProductNameContainingIgnoreCase(String flagDel,Integer productTypeId, String keyword, Pageable pageable);

}
