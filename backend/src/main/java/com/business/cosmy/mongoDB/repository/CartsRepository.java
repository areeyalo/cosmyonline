package com.business.cosmy.mongoDB.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.mongoDB.entity.Carts;

public interface CartsRepository extends MongoRepository<Carts, String> {
    
    List<Carts> findCartsByCustomerIdAndFlagDel(Integer customerId, String flagDel);

    List<OrderHistoryDTO> findByCustomerId(Integer customerId);   //เพิ่มตรงนี้มา

    Optional<Carts> findByCustomerIdAndFlagDel(Integer customerId, String flagDel);
    
    String findLatestOrderNoByCreateDate(String createDate);
    
    Carts findCartsByCustomerIdAndOrderNo(Integer customerId, String orderNo);
}



// package com.business.cosmy.mongoDB.repository;

// import java.util.List;
// import java.util.Optional;

// import org.springframework.data.mongodb.repository.MongoRepository;

// import com.business.cosmy.dto.OrderHistoryDTO;
// import com.business.cosmy.mongoDB.entity.Carts;

// public interface CartsRepository extends MongoRepository<Carts, String> {
    
//     List<Carts> findCartsByCustomerIdAndFlagDel(Integer customerId, String flagDel);

//     List<OrderHistoryDTO> findByCustomerId(Integer customerId);   //เพิ่มตรงนี้มา

//    //List<OrderHistoryDTO> findByUsername(String username, String role);   //เพิ่มตรงนี้มา

//     Optional<Carts> findByCustomerIdAndFlagDel(Integer customerId, String flagDel);
    
//     String findLatestOrderNoByCreateDate(String createDate);
    
//     Carts findCartsByCustomerIdAndOrderNo(Integer customerId, String orderNo);
// }
