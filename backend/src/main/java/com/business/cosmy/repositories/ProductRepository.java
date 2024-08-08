package com.business.cosmy.repositories;

import java.math.BigInteger;
import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.PagingAndSortingRepository;

import com.business.cosmy.entity.Products;

public interface ProductRepository extends PagingAndSortingRepository<Products, BigInteger>{

    List<Products> findAllByFlagDel(String flag_del, Pageable pageable);
    List<Products> findAllByFlagDelAndProductTypeId(String flagDel, Integer productGroupId, Pageable pageable);
    List<Products> findByFlagDelAndProductTypeId(String flagDel, Integer productGroupId);
    List<Products> findByFlagDel(String flagDel);
    Products findProductByProductId(BigInteger productId);
    List<Products> findByProductName(String productName);

}
