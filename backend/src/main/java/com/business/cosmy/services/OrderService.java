package com.business.cosmy.services;

import java.text.DecimalFormat;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;
import com.business.cosmy.dto.payload.response.OrderResponse;
import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.OrderDetail;
import com.business.cosmy.entity.OrderHead;

import com.business.cosmy.entity.OrderShippingAddress;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.entity.ShippingAddress;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.Product;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.repositories.CustomersRepository;
import com.business.cosmy.repositories.OrderDetailRepository;
import com.business.cosmy.repositories.OrderHeadRepository;
import com.business.cosmy.repositories.OrderShippingAddressRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.ShippingAddressRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;
import com.business.cosmy.secondEntity.TwcMaterialAllDTO;

@Service
public class OrderService {

    @Autowired
    private ProductCupSizeRepository productCupSizeRepository;

    @Autowired
    private OrderHeadRepository orderHeadRepository;

    @Autowired
    private OrderDetailRepository orderDetailRepository;
    
    @Autowired
    private CustomersRepository customersRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private ProductImageRepository productImageRepository;
    
    @Autowired
    private ProductRepositoryJdbc productRepositoryJdbc;
    
    @Autowired
    private ShippingAddressRepository shippingAddressRepository;
    
    @Autowired
    private OrderShippingAddressRepository orderShippingAddressRepository;
    
    @Autowired
    private StepService stepService;
    
    public OrderResponse createOrder(Integer shipNo,Carts requests) {
    	 OrderResponse response = new OrderResponse();
    	 LocalDateTime currentDate = LocalDateTime.now();  
    	 response.setStartTime(currentDate);
        
        try {
            OrderHead newOrder = new OrderHead();
            newOrder.setOrderNo(requests.getOrderNo());
            newOrder.setOrderDate(currentDate);
            newOrder.setCustomerId(requests.getCustomerId());
            newOrder.setCreatedDate(requests.getCreateDate());
            newOrder.setStatusId("A");
            newOrder.setStepId(10);

            int totalReqQty = 0;
            double totalOrderAmtExcvat = 0;
            double totalOrderAmtIncvat = 0;
            
            for (Product products : requests.getProducts()) {
                for (ProductDetail details : products.getProductDetails()) {
                    for (CartItem items : details.getItems()) {

                        OrderDetail newDetail = new OrderDetail();
                        newDetail.setOrderNo(requests.getOrderNo());
                        newDetail.setSeqNo(items.getSeqNo());
                        newDetail.setStyle(products.getProductName());
                        newDetail.setCup(items.getCup());
                        newDetail.setSize(items.getSize());
                        newDetail.setColor(details.getColor());
                        newDetail.setReqQty(items.getReqQty());
                        newDetail.setProductId(products.getProductId());

                        totalReqQty += items.getReqQty();

                        DecimalFormat df = new DecimalFormat("#.##");
                        double priceExcVat = Double.parseDouble(df.format(items.getPrice()));
                        double priceIncVat = Double.parseDouble(df.format(items.getPrice() * 1.07));

                            StockDTO stock = productRepositoryJdbc.findCheckStock(
                                    products.getProductName(), details.getColor(), items.getCupSap(), items.getSizeSap());
                            
                            newDetail.setStockQty(stock.getLeftQty() != 0 ? stock.getLeftQty() : stock.getStockQtyBgk5());

                        newDetail.setPriceExcVat(priceExcVat);
                        newDetail.setOrderAmtExcvat(priceExcVat * items.getReqQty());
                        newDetail.setPriceIncVat(priceIncVat);
                        newDetail.setOrderAmtIncVat(priceIncVat * items.getReqQty());

                        totalOrderAmtExcvat += newDetail.getOrderAmtExcvat();
                        totalOrderAmtIncvat += newDetail.getOrderAmtIncVat();

                        orderDetailRepository.save(newDetail);
                    }
                }
            }
            
            newOrder.setTotalReqQty(totalReqQty);
            newOrder.setTotalOrderAmtExcvat(totalOrderAmtExcvat);
            newOrder.setTotalOrderAmtIncvat(totalOrderAmtIncvat);
            orderHeadRepository.save(newOrder);
            
            OrderShippingAddress shipAddress = new OrderShippingAddress();
            if(shipNo != 0) {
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
            }else {
            	shipAddress.setShipNo(null);
                shipAddress.setOrderNo(requests.getOrderNo());
                shipAddress.setCustId(requests.getCustomerId());
                shipAddress.setShipAddress("-");
                shipAddress.setShipDistrict("-");
                shipAddress.setShipProvince("-");
                shipAddress.setShipPostcode("-");
                shipAddress.setShipPhone("-");
                orderShippingAddressRepository.save(shipAddress);
            }
            response.setStatus("Success");
            response.setCustomerId(requests.getCustomerId());
            response.setCustName(requests.getCustName());
            response.setCustSurname(requests.getCustSurname());
            response.setOrderNo(requests.getOrderNo());
            response.setCreateDate(currentDate);
            response.setProducts(requests.getProducts());
            response.setShipAddress(shipAddress);
            response.setMessage("Order Completed.");
            
            stepService.updateStep(requests.getOrderNo(),requests.getCustomerId());
     
            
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
    
    public Carts findOrderInCarts(String orderNo) {
        OrderHead orderHead = orderHeadRepository.findByOrderNo(orderNo);
        Optional<Customers> custOpt = customersRepository.findById(orderHead.getCustomerId());
        Customers cust = custOpt.orElseThrow(() -> new RuntimeException("Customer not found for ID: " + orderHead.getCustomerId()));
        Carts cart = new Carts();
        cart.setCustomerId(orderHead.getCustomerId());
        cart.setCompanyId(cust.getCompanyId());
        cart.setCustName(cust.getCustName());
        cart.setCustSurname(cust.getCustSurname());
        cart.setFlagDel("A".equals(orderHead.getStatusId()) ? "0" : "1".equals(orderHead.getStatusId()) ? "1" : null);
        cart.setOrderNo(orderHead.getOrderNo());
        cart.setCreateDate(orderHead.getCreatedDate());
        cart.setOrderDate(orderHead.getOrderDate());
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

                    ProductImages productImg = productImageRepository.findByProductIdAndImageHead(
                            oDtProd.getProductId(), 1);     
                    
                    detail.setFilePath(productImg != null ? productImg.getFilePath() : "");

                    List<CartItem> items = new ArrayList<>();

                    // Fetch order details for the specific product and color
                    List<OrderDetail> orderDetailList = orderDetailRepository.findByOrderNoAndProductIdAndColor(
                            orderNo, oDtProd.getProductId(), color);

                    for (OrderDetail oDtDetail : orderDetailList) {
                        ProductCupSize cupSize = productCupSizeRepository.findByProductIdAndCupAndSize(
                                oDtDetail.getProductId(), oDtDetail.getCup(), oDtDetail.getSize());
                        OrderDetail price = orderDetailRepository.findByOrderNoAndStyleAndCupAndSizeAndColor(orderNo, oDtProd.getProductName(), oDtDetail.getCup(), oDtDetail.getSize(), color);
                        if (cupSize != null) {                       	
                            CartItem item = new CartItem();
                            item.setSeqNo(oDtDetail.getSeqNo());
                            item.setCup(cupSize.getCup());
                            item.setSize(cupSize.getSize());
                            item.setCupSap(cupSize.getCupSap());
                            item.setSizeSap(cupSize.getSizeSap());
                            item.setReqQty(oDtDetail.getReqQty());
                            item.setPrice(Optional.ofNullable(price.getPriceIncVat()).orElse(0.0));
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

    //เพิ่มมาสำหรับปุ่ม cancel
    @Transactional
    public void flagDelete(String orderNo, Integer customerId) {
        OrderHead orderHead = orderHeadRepository.findByOrderNo(orderNo);
        if (orderHead != null) {
            orderHead.setStepId(99);
            orderHead.setStatusId("D");
            orderHeadRepository.save(orderHead);
           //update logstep
            stepService.updateStep(orderNo,customerId);
        } else {
            throw new RuntimeException("Order not found for orderNo: " + orderNo);
        }
      
    }

    public OrderShippingAddress findByOrderNo(String orderNo) {
    	return orderShippingAddressRepository.findByOrderNo(orderNo);
    }
 
    public Carts ReOrder(String orderNo) {
        OrderHead orderHead = orderHeadRepository.findByOrderNo(orderNo);
        Optional<Customers> custOpt = customersRepository.findById(orderHead.getCustomerId());
        Customers cust = custOpt.orElseThrow(() -> new RuntimeException("Customer not found for ID: " + orderHead.getCustomerId()));
        Carts cart = new Carts();
        cart.setCustomerId(orderHead.getCustomerId());
        cart.setCompanyId(cust.getCompanyId());
        cart.setCustName(cust.getCustName());
        cart.setCustSurname(cust.getCustSurname());
        cart.setFlagDel("0");
        cart.setOrderNo(orderHead.getOrderNo());
        cart.setCreateDate(orderHead.getCreatedDate());
        cart.setOrderDate(orderHead.getOrderDate());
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

                    ProductImages productImg = productImageRepository.findByProductIdAndImageHead(
                            oDtProd.getProductId(), 1);     
                    
                    detail.setFilePath(productImg != null ? productImg.getFilePath() : "");

                    List<CartItem> items = new ArrayList<>();

                    // Fetch order details for the specific product and color
                    List<OrderDetail> orderDetailList = orderDetailRepository.findByOrderNoAndProductIdAndColor(
                            orderNo, oDtProd.getProductId(), color);

                    for (OrderDetail oDtDetail : orderDetailList) {
                        ProductCupSize cupSize = productCupSizeRepository.findByProductIdAndCupAndSize(
                                oDtDetail.getProductId(), oDtDetail.getCup(), oDtDetail.getSize());
                        OrderDetail price = orderDetailRepository.findByOrderNoAndStyleAndCupAndSizeAndColor(orderNo, oDtProd.getProductName(), oDtDetail.getCup(), oDtDetail.getSize(), color);
                        if (cupSize != null) {                           
                            CartItem item = new CartItem();
                            item.setSeqNo(oDtDetail.getSeqNo());
                            item.setCup(cupSize.getCup());
                            item.setSize(cupSize.getSize());
                            item.setCupSap(cupSize.getCupSap());
                            item.setSizeSap(cupSize.getSizeSap());
                            item.setReqQty(oDtDetail.getReqQty());
                            item.setPrice(Optional.ofNullable(price.getPriceExcVat()).orElse(0.0));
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
    
}
