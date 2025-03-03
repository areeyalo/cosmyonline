package com.business.cosmy.repositories;

import java.math.BigInteger;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.business.cosmy.entity.OrderDetail;

public interface OrderDetailRepository extends JpaRepository<OrderDetail,Integer>{

	List<OrderDetail> findByOrderNo(String orderNo);

	@Query("SELECT DISTINCT o.style FROM OrderDetail o WHERE o.orderNo = :orderNo")
	List<String> findDistinctStylesByOrderNo(@Param("orderNo") String orderNo);
	
	@Query("SELECT DISTINCT o.color FROM OrderDetail o WHERE o.orderNo = :orderNo")
	List<String> findDistinctColorsByOrderNo(@Param("orderNo") String orderNo);

	List<OrderDetail> findByOrderNoAndProductIdAndColor(String orderNo, BigInteger productId, String color);

	@Query("SELECT DISTINCT od.color FROM OrderDetail od WHERE od.orderNo = :orderNo AND od.productId = :productId")
	List<String> findDistinctColorsByOrderNoAndProductId(@Param("orderNo") String orderNo, @Param("productId") BigInteger productId);
	
	OrderDetail findByOrderNoAndStyleAndCupAndSizeAndColor(String orderNo, String style, String cup, String size, String color);
}
