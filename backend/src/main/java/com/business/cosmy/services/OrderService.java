package com.business.cosmy.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;
import com.business.cosmy.dto.payload.response.OrderResponse;
import com.business.cosmy.entity.OrderDetail;
import com.business.cosmy.entity.OrderHead;
//import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.OrderShippingAddress;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.entity.ShippingAddress;
import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.Product;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.repositories.OrderDetailRepository;
import com.business.cosmy.repositories.OrderHeadRepository;
import com.business.cosmy.repositories.OrderShippingAddressRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.ProfileRepository;
import com.business.cosmy.repositories.ShippingAddressRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;;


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

    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepositoryJdbc;

    // public List<OrderHistoryDTO> getOrderHistory(Integer customerId, String companyCode) {
    //     return orderHistoryRepositoryJdbc.findByCustomerId(customerId, companyCode);
    // }
    
    @Autowired
    private ShippingAddressRepository shippingAddressRepository;
    
    @Autowired
    private OrderShippingAddressRepository orderShippingAddressRepository;
    
    
    public OrderResponse createOrder(Integer shipNo,Carts requests) {
    	 OrderResponse response = new OrderResponse();
    	 LocalDateTime currentDate = LocalDateTime.now();  
    	 response.setStartTime(currentDate);
        
        try {
            OrderHead newOrder = new OrderHead();
            newOrder.setOrderNo(requests.getOrderNo());
            newOrder.setOrderDate(currentDate);
            newOrder.setCustomerId(requests.getCustomerId());
            newOrder.setCreatedDate(currentDate);
            newOrder.setStatusId("A");
            newOrder.setStepId(10);
            //newOrder.setCompanyCode(requests.getCompanyCode());
            orderHeadRepository.save(newOrder);

            for (Product products : requests.getProducts()) {
                for (ProductDetail details : products.getProductDetails()) {
                    for (CartItem items : details.getItems()) {
                        ProductCupsizeDTO cupSize = productRepositoryJdbc
                                .findStockQtyCupSizeByProductIdAndColorCodeAndCupAndSize(products.getProductId(),
                                		details.getColor(), items.getCup(), items.getSize());

                        if(cupSize != null) {
                        OrderDetail newDetail = new OrderDetail();
                        newDetail.setOrderNo(requests.getOrderNo());
                        newDetail.setSeqNo(items.getSeqNo());
                        newDetail.setStyle(products.getProductName());
                        newDetail.setCup(items.getCup() );
                        newDetail.setSize(items.getSize());
                        newDetail.setColor(details.getColor());
                        newDetail.setReqQty(items.getReqQty());
                        newDetail.setOrderQty(cupSize.getStockQtyTotal());
                        newDetail.setProductId(products.getProductId());
                        orderDetailRepository.save(newDetail);
                        }else {
                        	StockDTO stock = productRepositoryJdbc.findCheckStockBGK5(
                        			products.getProductName(), details.getColor(), items.getCupSap(), items.getSizeSap());
                        	OrderDetail newDetail = new OrderDetail();
                            newDetail.setOrderNo(requests.getOrderNo());
                            newDetail.setSeqNo(items.getSeqNo());
                            newDetail.setStyle(products.getProductName());
                            newDetail.setCup(items.getCup() );
                            newDetail.setSize(items.getSize());
                            newDetail.setColor(details.getColor());
                            newDetail.setReqQty(items.getReqQty());
                            newDetail.setOrderQty(stock.getStockQtyBgk5());
                            newDetail.setProductId(products.getProductId());
                            orderDetailRepository.save(newDetail);
                        }
                    }
                }
            }
            OrderShippingAddress shipAddress = new OrderShippingAddress();
            ShippingAddress shipData = shippingAddressRepository.findShippingAddressByShipNo(shipNo);
            shipAddress.setShipNo(shipNo);
            shipAddress.setOrderNo(requests.getOrderNo());
            shipAddress.setCustId(requests.getCustomerId());
            shipAddress.setShipAddress(shipData.getShipAddress());
            shipAddress.setShipDistrict(shipData.getShipDistrict());
            shipAddress.setShipProvince(shipData.getShipProvince());
            shipAddress.setShipPostcode(shipData.getShipPostcode());
            shipAddress.setShipPhone(shipData.getShipPhone());
            orderShippingAddressRepository.save(shipAddress);
            
            response.setStatus("Success");
            response.setCustomerId(requests.getCustomerId());
            response.setCustName(requests.getCustName());
            response.setCustSurname(requests.getCustSurname());
            response.setOrderNo(requests.getOrderNo());
            response.setCreateDate(currentDate);
            response.setProducts(requests.getProducts());
            response.setMessage("Order Completed.");
        } catch (Exception e) {
            response.setStatus("Failed");
            response.setMessage("Error occurred: " + e.getMessage());
            response.setErrorTime(currentDate);
        }
        
        response.setEndTime(currentDate);
        return response;
    }
    
    public List<OrderHead> findByOrderHead() {
    	return  orderHeadRepository.findAll();
    }
    
    public Carts findOrderInCarts(Integer customerId, String orderNo) {
        Profile profile = profileRepository.findProfileByCustId(customerId);
        OrderHead orderHead = orderHeadRepository.findByOrderNoAndCustomerId(orderNo, customerId);
        
        Carts cart = new Carts();
        cart.setCustomerId(orderHead.getCustomerId());
        cart.setCompanyCode(profile.getCompanyCodeMember() != null ? profile.getCompanyCodeMember() : profile.getCompanyCode());
        cart.setCustName(profile.getCustName());
        cart.setCustSurname(profile.getCustSurname());
        cart.setFlagDel("A".equals(orderHead.getStatusId()) ? "0" : "1".equals(orderHead.getStatusId()) ? "1" : null);
        cart.setOrderNo(orderHead.getOrderNo());
        cart.setCreateDate(orderHead.getCreatedDate());
        cart.setStepId(orderHead.getStepId());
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

                // Fetch distinct colors for the current product
                List<String> colorInOrder = orderDetailRepository.findDistinctColorsByOrderNoAndProductId(orderNo, oDtProd.getProductId());

                for (String color : colorInOrder) {
                    ProductDetail detail = new ProductDetail();
                    detail.setColor(color);

                    List<ProductImages> productImg = productImageRepository.findListByProductIdAndImageHeadAndColorCode(
                            oDtProd.getProductId(), 1, color);
                    
                    if (productImg != null && !productImg.isEmpty()) {
                        detail.setFilePath(productImg.get(0).getFilePath()); 
                    } else {
                        detail.setFilePath(""); 
                    }

                    List<CartItem> items = new ArrayList<>();

                    // Fetch order details for the specific product and color
                    List<OrderDetail> orderDetailList = orderDetailRepository.findByOrderNoAndProductIdAndColor(
                            orderNo, oDtProd.getProductId(), color);

                    for (OrderDetail oDtDetail : orderDetailList) {
                        ProductCupSize cupSize = productCupSizeRepository.findByProductIdAndCupAndSize(
                                oDtDetail.getProductId(), oDtDetail.getCup(), oDtDetail.getSize());
                        
                        if (cupSize != null) {
                            CartItem item = new CartItem();
                            item.setSeqNo(oDtDetail.getSeqNo());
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
                product.setProductDetails(details);
                products.add(product);
            }
        }
        cart.setProducts(products);
        return cart;
    }
    
    List<ProductRequest> findOldOrder(String orderNo,Integer customerId){
    	OrderHead orderHead = orderHeadRepository.findByOrderNoAndCustomerId(orderNo, customerId);
    	
		return null;
    	
    }

    //เพิ่มมาสำหรับปุ่ม cancel
    @Transactional
    public void flagDelete(String orderNo) {
        OrderHead orderHead = orderHeadRepository.findByOrderNo(orderNo);
        if (orderHead != null) {
            orderHead.setStepId(99);
            orderHead.setStatusId("D");
            orderHeadRepository.save(orderHead);
           
        } else {
            throw new RuntimeException("Order not found for orderNo: " + orderNo);
        }
      
    }
    
    // @Transactional
    // public Customers getOrderByRole(String role) {
    //     Customers customers = orderHeadRepository.getOrderByRole(role);
    //     return  null;
    // }
    
    public OrderShippingAddress findByOrderNo(String orderNo) {
    	return orderShippingAddressRepository.findByOrderNo(orderNo);
    }
 
    // public List<OrderHead> getOrderByRole(String role) {
    //     return orderHeadRepository.findOrdersByRole(role);
    // }
    
}
