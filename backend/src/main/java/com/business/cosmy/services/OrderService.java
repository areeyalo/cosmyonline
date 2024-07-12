package com.business.cosmy.services;

import java.math.BigInteger;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.payload.response.OrderResponse;
import com.business.cosmy.entity.OrderDetail;
import com.business.cosmy.entity.OrderHead;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.Product;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.repositories.OrderDetailRepository;
import com.business.cosmy.repositories.OrderHeadRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;

@Service
public class OrderService {

    @Autowired
    private ProductCupSizeRepository productCupSizeRepository;

    @Autowired
    private OrderHeadRepository orderHeadRepository;

    @Autowired
    private OrderDetailRepository orderDetailRepository;

    public OrderResponse createOrder(Carts requests) {
        OrderResponse response = new OrderResponse();
        LocalDate currentDate = LocalDate.now();
        Date createDate = Date.from(currentDate.atStartOfDay(ZoneId.systemDefault()).toInstant());
        LocalDateTime startTime = LocalDateTime.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        
        response.setStartTime(startTime.format(formatter));
        
        try {
            OrderHead newOrder = new OrderHead();
            newOrder.setOrderNo(requests.getOrderNo());
            newOrder.setOrderDate(createDate);
            newOrder.setCustomerId(requests.getCustomerId());
            newOrder.setCreatedDate(createDate);
            newOrder.setStatusId("A");

            orderHeadRepository.save(newOrder);

            for (Product products : requests.getProducts()) {
                for (ProductDetail details : products.getProductDetails()) {
                    for (CartItem items : details.getItems()) {
                        ProductCupSize cupSize = productCupSizeRepository
                                .findByProductIdAndCupAndSize(products.getProductId(), items.getCup(), items.getSize());
                        
                        OrderDetail newDetail = new OrderDetail();
                        newDetail.setOrderNo(requests.getOrderNo());
                        newDetail.setSeqNo(requests.getCustomerId());
                        newDetail.setStyle(products.getProductName());
                        newDetail.setCup(items.getCup() );
                        newDetail.setSize(items.getSize());
                        newDetail.setColor(details.getColor());
                        newDetail.setReqQty(items.getReqQty());
                        newDetail.setOrderQty(cupSize.getStockQty());

                        orderDetailRepository.save(newDetail);
                    }
                }
            }
            
            response.setStatus("Success");
            response.setCustomerId(requests.getCustomerId());
            response.setCustName(requests.getCustName());
            response.setCustPhone(requests.getCustPhone());
            response.setOrderNo(requests.getOrderNo());
            response.setCreateDate(createDate);
            response.setProducts(requests.getProducts());
            response.setMessage("Order created successfully.");
        } catch (Exception e) {
            response.setStatus("Failed");
            response.setMessage("Error occurred: " + e.getMessage());
            response.setErrorTime(LocalDateTime.now().format(formatter));
        }
        
        response.setEndTime(LocalDateTime.now().format(formatter));
        return response;
    }
    
    public List<OrderHead> findByOrderHead() {
    	return  orderHeadRepository.findAll();
    }

}
