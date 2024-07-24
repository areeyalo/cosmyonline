package com.business.cosmy.services;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.payload.response.OrderResponse;
import com.business.cosmy.entity.OrderDetail;
import com.business.cosmy.entity.OrderHead;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.Product;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.repositories.OrderDetailRepository;
import com.business.cosmy.repositories.OrderHeadRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.ProfileRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;

@Service
public class OrderService {

    @Autowired
    private ProductCupSizeRepository productCupSizeRepository;

    @Autowired
    private OrderHeadRepository orderHeadRepository;

    @Autowired
    private OrderDetailRepository orderDetailRepository;
    
    @Autowired
    private ProfileRepository profileRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private ProductImageRepository productImageRepository;
    
    @Autowired
    private ProductRepositoryJdbc productRepositoryJdbc;
    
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
            newOrder.setStepId(10);

            orderHeadRepository.save(newOrder);

            for (Product products : requests.getProducts()) {
                for (ProductDetail details : products.getProductDetails()) {
                    for (CartItem items : details.getItems()) {
                        ProductCupsizeDTO cupSize = productRepositoryJdbc
                                .findByProductIdAndCupAndSize(products.getProductId(), items.getCup(), items.getSize());
                        
                        OrderDetail newDetail = new OrderDetail();
                        newDetail.setOrderNo(requests.getOrderNo());
                        newDetail.setSeqNo(10);
                        newDetail.setStyle(products.getProductName());
                        newDetail.setCup(items.getCup() );
                        newDetail.setSize(items.getSize());
                        newDetail.setColor(details.getColor());
                        newDetail.setReqQty(items.getReqQty());
                        newDetail.setOrderQty(cupSize.getStockQtyTotal());
                        newDetail.setProductId(products.getProductId());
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
            response.setMessage("Order Completed.");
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
    
    public Carts findOrderInCarts(Integer customerId, String orderNo) {
        OrderHead orderHead = orderHeadRepository.findByOrderNoAndCustomerId(orderNo, customerId);
        Profile profile = profileRepository.findProfileByCustId(customerId);

        Carts cart = new Carts();
        cart.setCustomerId(orderHead.getCustomerId());
        cart.setCustName(profile.getNameEn());
        cart.setCustPhone(profile.getPhoneNo());
        cart.setFlagDel("0");
        cart.setOrderNo(orderHead.getOrderNo());
        cart.setCreateDate(orderHead.getCreatedDate());

        List<Product> products = new ArrayList<>();

        // Fetch distinct styles in the order
        List<String> styInOrder = orderDetailRepository.findDistinctStylesByOrderNo(orderNo);

        for (String style : styInOrder) {
            List<Products> prodList = productRepository.findByProductName(style);

            for (Products oDtProd : prodList) {
                Product product = new Product();
                product.setProductId(oDtProd.getProductId());
                product.setProductName(oDtProd.getProductName());

                List<ProductDetail> details = new ArrayList<>();

                // Fetch distinct colors in the order
                List<String> colorInOrder = orderDetailRepository.findDistinctColorsByOrderNo(orderNo);

                for (String color : colorInOrder) {
                    List<ProductImages> productImg = productImageRepository.findListByProductIdAndImageHeadAndColorCode(
                            oDtProd.getProductId(), 1, color);

                    for(ProductImages img : productImg) {
                        ProductDetail detail = new ProductDetail();
                        detail.setColor(color);
                        detail.setFilePath(img.getFilePath());

                        List<CartItem> items = new ArrayList<>();

                        // Fetch order details
                        List<OrderDetail> orderDetailList = orderDetailRepository.findByOrderNoAndProductIdAndColor(
                                orderNo, oDtProd.getProductId(), color);

                        for (OrderDetail oDtDetail : orderDetailList) {
                            ProductCupSize cupSize = productCupSizeRepository.findByProductIdAndCupAndSize(
                                    oDtDetail.getProductId(), oDtDetail.getCup(), oDtDetail.getSize());
                            if (cupSize != null) {
                                CartItem item = new CartItem();
                                item.setCup(cupSize.getCup());
                                item.setSize(cupSize.getSize());
                                item.setCupSap(cupSize.getCupSap());
                                item.setSizeSap(cupSize.getSizeSap());
                                item.setReqQty(oDtDetail.getReqQty());
                                item.setPrice(cupSize.getPrice());
                                items.add(item);
                            }
                        }
                        detail.setItems(items);
                        details.add(detail);
                    }
                }
                product.setProductDetails(details);
                products.add(product);
            }
        }
        cart.setProducts(products);
        return cart;
    }

 
}
