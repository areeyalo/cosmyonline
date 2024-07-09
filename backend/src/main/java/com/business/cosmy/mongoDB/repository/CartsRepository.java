package com.business.cosmy.mongoDB.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.business.cosmy.mongoDB.entity.Carts;

public interface CartsRepository extends MongoRepository<Carts,String>{
    
    List<Carts> findCartsByCustomerId(Integer customerId);

    Optional<Carts> findByCustomerId(Integer customerId);  
}
