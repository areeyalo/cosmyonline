package com.business.cosmy.mongoDB.service;

import java.math.BigInteger;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.entity.RunningOrder;
import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductDetailRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.ItemChangeQty;
import com.business.cosmy.mongoDB.entity.Product;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.mongoDB.repository.CartsRepository;
import com.business.cosmy.repositories.CustomersRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.RunningOrderRepository;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;
import com.business.cosmy.secondEntity.TwcMaterialAllDTO;
import com.business.cosmy.secondRepositories.jdbc.TwcMaterialRepositoryJdbc;
import com.business.cosmy.dto.OrderHistoryDTO;

import org.springframework.transaction.annotation.Transactional;

@Service
public class CartsService {

    @Autowired
    private CartsRepository cartsRepository;

    @Autowired
    private CustomersRepository customersRepository;

    @Autowired
    private ProductImageRepository productImageRepository;

    @Autowired
    private ProductCupSizeRepository productCupSizeRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private RunningOrderRepository runningOrderRepository;

    @Autowired
    private  OrderHistoryRepositoryJdbc  orderHistoryRepositoryJdbc;
   
    @Transactional
    public Carts createCart(Integer customerId, List<ProductRequest> requests) {

        Optional<Customers> custOpt = customersRepository.findById(customerId);
        Customers cust = custOpt.orElseThrow(() -> new RuntimeException("Customer not found for ID: " + customerId));

        Carts cart = new Carts();
        cart.setCustomerId(customerId);
        cart.setCompanyId(cust.getCompanyId());
        cart.setCustName(cust.getCustName());
        cart.setCustSurname(cust.getCustSurname());
        cart.setFlagDel("0");
        String newOrderNo = generateOrderNo();
        cart.setOrderNo(newOrderNo);
        LocalDateTime currentDate = LocalDateTime.now();
        cart.setCreateDate(currentDate);

        List<Product> products = new ArrayList<>();
        for (ProductRequest request : requests) {
            Products prod = productRepository.findProductByProductId(request.getProductId());
            if (prod == null) {
                throw new RuntimeException("Product not found for productId: " + request.getProductId());
            }

            Product product = new Product();
            product.setProductId(prod.getProductId());
            product.setProductName(prod.getProductName());

            List<ProductDetail> details = new ArrayList<>();
            for (ProductDetailRequest detailRequest : request.getProductDetails()) {
                ProductImages productImg = productImageRepository.findByProductIdAndImageHead(
                        request.getProductId(), 1);

                ProductDetail detail = new ProductDetail();
                detail.setColor(detailRequest.getColor());
                detail.setFilePath(productImg != null ? productImg.getFilePath() : "");

                List<CartItem> items = new ArrayList<>();
                for (ItemRequest itemRequest : detailRequest.getItems()) {
                    ProductCupSize cupsize = productCupSizeRepository.findByProductIdAndCupAndSize(
                            request.getProductId(), itemRequest.getCup(), itemRequest.getSize());
                    if (cupsize == null) {
                        throw new RuntimeException("Cup size not found for productId: " + request.getProductId()
                                + ", cup: " + itemRequest.getCup() + ", and size: " + itemRequest.getSize());
                    }
                    CartItem item = new CartItem();
                    item.setSeqNo(itemRequest.getSeqNo());
                    item.setCup(cupsize.getCup());
                    item.setSize(cupsize.getSize());
                    item.setCupSap(cupsize.getCupSap());
                    item.setSizeSap(cupsize.getSizeSap());
                    item.setReqQty(itemRequest.getReqQty());
                    // DecimalFormat df = new DecimalFormat("#.##");
                    DecimalFormat df = new DecimalFormat("#.00"); // fix 2 decimal digits
                    df.setRoundingMode(RoundingMode.HALF_UP); // ปัดเศษแบบทั่วไป
                    double formattedPrice = Double.parseDouble(df.format(itemRequest.getPrice()));
                    item.setPrice(formattedPrice);
                    
                    double vat = formattedPrice * 1.07;
                    double priceIncVat = Double.parseDouble(df.format(vat));
                    item.setPriceIncVat(priceIncVat);
                    items.add(item);
                    
                }

                detail.setItems(items);
                details.add(detail);
            }

            product.setProductDetails(details);
            products.add(product);
        }

        cart.setProducts(products);

        return cartsRepository.save(cart);
    }

    public Carts getCartByCustomerId(Integer customerId) {
    	return cartsRepository.findCartsByCustomerIdAndFlagDel(customerId, "0");
    }

    public Page<OrderHistoryDTO> findByCustomerId(Integer pageNo, Integer pageSize, String sortBy, String search, Integer custId, Integer companyId, String startDate, String endDate, Integer filterId_group) { 
        //Sort sort = Sort.by(Sort.Direction.ASC, "companyName");
        Sort sort;
    if (sortBy == null || sortBy.isEmpty()) {
        sort = Sort.by(Sort.Order.desc("orderDate")).and(Sort.by(Sort.Order.asc("stepId_group")));
    } else {
        List<Sort.Order> orders = Arrays.stream(sortBy.split(","))
            .map(field -> {
                switch (field.trim()) {
                    case "orderDate":
                        return Sort.Order.desc("orderDate"); 
                    case "stepId_group":
                        return Sort.Order.asc("stepId_group"); 
                    default:
                        throw new IllegalArgumentException("Invalid sort field: " + field);
                }
            })
            .collect(Collectors.toList());

        sort = Sort.by(orders);
    }
	    Pageable paging = PageRequest.of(pageNo, pageSize, sort);
        return orderHistoryRepositoryJdbc.findByCustomerId(paging, search, custId, companyId, startDate, endDate, filterId_group);
    }



    public Carts addItem(Integer customerId, BigInteger productId, String color, List<ItemRequest> itemRequests) {
        Optional<Carts> optionalCarts = cartsRepository.findByCustomerIdAndFlagDel(customerId, "0");
        if (optionalCarts.isPresent()) {
            Carts carts = optionalCarts.get();
            boolean productExists = false;

            for (Product product : carts.getProducts()) {
                if (product.getProductId().equals(productId)) {
                    productExists = true;
                    boolean productDetailExists = false;

                    for (ProductDetail productDetail : product.getProductDetails()) {
                        if (productDetail.getColor().equals(color)) {
                            addItemsToProductDetail(productDetail, itemRequests, productId);
                            cartsRepository.save(carts);
                            productDetailExists = true;
                            break;
                        }
                    }

                    if (!productDetailExists) {
                        ProductDetail newProductDetail = createNewProductDetail(productId, color, itemRequests);
                        product.getProductDetails().add(newProductDetail);
                        cartsRepository.save(carts);
                    }
                    break;
                }
            }

            if (!productExists) {
                Product newProduct = createNewProductWithDetails(productId, color, itemRequests);
                carts.getProducts().add(newProduct);
                cartsRepository.save(carts);
            }

            return carts;
        } else {
            System.out.println("Cart not found for customerId: " + customerId);
            return null;
        }
    }

    private ProductDetail createNewProductDetail(BigInteger productId, String color, List<ItemRequest> itemRequests) {
        ProductImages productImg = productImageRepository.findByProductIdAndImageHead(productId, 1);
        
        ProductDetail newProductDetail = new ProductDetail();
        newProductDetail.setColor(color);
        newProductDetail.setFilePath(productImg != null ? productImg.getFilePath() : "");
        newProductDetail.setItems(new ArrayList<>());

        addItemsToProductDetail(newProductDetail, itemRequests, productId);

        return newProductDetail;
    }

    private void addItemsToProductDetail(ProductDetail productDetail, List<ItemRequest> itemRequests, BigInteger productId) {
        if (productDetail.getItems() == null) {
            productDetail.setItems(new ArrayList<>());
        }

        for (ItemRequest itemRequest : itemRequests) {
            ProductCupSize cupsize = productCupSizeRepository.findByProductIdAndCupAndSize(productId,
                    itemRequest.getCup(), itemRequest.getSize());
            if (cupsize != null) {
                boolean itemExists = false;
                for (CartItem existingItem : productDetail.getItems()) {
                    if (existingItem.getCup().equals(cupsize.getCup()) && existingItem.getSize().equals(cupsize.getSize())) {
                        existingItem.setReqQty(existingItem.getReqQty() + itemRequest.getReqQty());
                        itemExists = true;
                        break;
                    }
                }
                if (!itemExists) {
                    CartItem newItem = new CartItem();
                    newItem.setSeqNo(itemRequest.getSeqNo());
                    newItem.setCup(cupsize.getCup());
                    newItem.setSize(cupsize.getSize());
                    newItem.setCupSap(cupsize.getCupSap());
                    newItem.setSizeSap(cupsize.getSizeSap());
                    newItem.setReqQty(itemRequest.getReqQty());
                    // DecimalFormat df = new DecimalFormat("#.##");
                    DecimalFormat df = new DecimalFormat("#.00"); // fix 2 decimal digits
                    df.setRoundingMode(RoundingMode.HALF_UP); // ปัดเศษแบบทั่วไป
                    double formattedPrice = Double.parseDouble(df.format(itemRequest.getPrice()));
                    newItem.setPrice(formattedPrice);
                    
                    double vat = formattedPrice * 1.07;
                    //double vat = Double.parseDouble(df.format(itemRequest.getPrice()) ) * 1.07;
                    double priceIncVat = Double.parseDouble(df.format(vat));
                    newItem.setPriceIncVat(priceIncVat);
                    productDetail.getItems().add(newItem);
                }
            } else {
                System.out.println("ProductCupSize not found for productId: " + productId + ", cup: "
                        + itemRequest.getCup() + ", size: " + itemRequest.getSize());
            }
        }
    }

    private Product createNewProductWithDetails(BigInteger productId, String color, List<ItemRequest> itemRequests) {
        Product newProduct = new Product();
        Products productData = productRepository.findProductByProductId(productId);

        newProduct.setProductId(productData.getProductId());
        newProduct.setProductName(productData.getProductName());

        ProductDetail newProductDetail = createNewProductDetail(productId, color, itemRequests);

        List<ProductDetail> productDetailList = new ArrayList<>();
        productDetailList.add(newProductDetail);
        newProduct.setProductDetails(productDetailList);

        return newProduct;
    }

    public Carts updateReqQty(Integer customerId, List<ItemChangeQty> itemRequests) {
        Optional<Carts> optionalCarts = cartsRepository.findByCustomerIdAndFlagDel(customerId, "0");

        if (optionalCarts.isPresent()) {
            Carts cart = optionalCarts.get();

            Map<String, Integer> updateMap = new HashMap<>();
            for (ItemChangeQty req : itemRequests) {
                for (CartItem item : req.getItems()) {
                    String key = req.getProductId() + "_" + req.getColor() + "_" + item.getCup() + "_" + item.getSize();
                    updateMap.put(key, item.getReqQty());
                }
            }

            cart.getProducts().forEach(product -> 
                product.getProductDetails().forEach(detail -> 
                    detail.getItems().forEach(item -> {
                        String key = product.getProductId() + "_" + detail.getColor() + "_" + item.getCup() + "_" + item.getSize();
                        if (updateMap.containsKey(key)) {
                            item.setReqQty(updateMap.get(key));
                        }
                    })
                )
            );

            return cartsRepository.save(cart);
        } else {
            throw new RuntimeException("Cart not found");
        }
    }


    @Transactional
    public void removeItem(Integer customerId, BigInteger productId, String color, String cup, String size) {
        Optional<Carts> optionalCart = cartsRepository.findByCustomerIdAndFlagDel(customerId, "0");

        if (optionalCart.isPresent()) {
            Carts cart = optionalCart.get();
            List<Product> productsList = cart.getProducts();

            productsList.forEach(products -> {
                if (products.getProductId().equals(productId)) {
                    List<ProductDetail> productDetailsList = products.getProductDetails();
                    productDetailsList.removeIf(productDetail -> {
                        if (productDetail.getColor().equals(color)) {
                            List<CartItem> items = productDetail.getItems();
                            items.removeIf(item -> item.getCup().equals(cup) && item.getSize().equals(size));
                            return items.isEmpty();
                        }
                        return false;
                    });
                }
            });

            productsList.removeIf(products -> products.getProductId().equals(productId) && products.getProductDetails().isEmpty());

            cart.getProducts().forEach(products -> {
                List<ProductDetail> productDetailsList = products.getProductDetails();

                productDetailsList.forEach(productDetail -> {
                    if (products.getProductId().equals(productId) && productDetail.getColor().equals(color)) {
                        List<CartItem> items = productDetail.getItems();

                        items.removeIf(item -> item.getCup().equals(cup) && item.getSize().equals(size));
                    }
                });
            });      
            
            if (productsList.isEmpty()) {
            	cart.setFlagDel("1");
            	cartsRepository.save(cart);
            } else {
                cartsRepository.save(cart);
            }
        } else {
            throw new RuntimeException("Cart not found");
        }
    }

    public String generateOrderNo() {
        LocalDate currentDate = LocalDate.now();
        DateTimeFormatter yearFormatter = DateTimeFormatter.ofPattern("yyyy");
        DateTimeFormatter monthFormatter = DateTimeFormatter.ofPattern("MM");
        DateTimeFormatter yearFormatterOrder = DateTimeFormatter.ofPattern("yy");

        String yearPart = currentDate.format(yearFormatter);
        String monthPart = currentDate.format(monthFormatter);
        String yearOrder = currentDate.format(yearFormatterOrder);

        RunningOrder running = runningOrderRepository.findByYearAndMonth(yearPart, monthPart);
        int newCounter = 0;

        if (running != null) {
            newCounter = running.getRunningOrder() + 1;
        }
        String counterPart = String.format("%05d", newCounter);

        if (running == null) {
            RunningOrder newRunning = new RunningOrder();
            newRunning.setYear(yearPart);
            newRunning.setMonth(monthPart);
            newRunning.setPrecodeRunning("C");
            newRunning.setRunningOrder(1);
            newRunning.setFlagDel("0");
            runningOrderRepository.save(newRunning); 
            String precodeRunning = newRunning.getPrecodeRunning();
            return precodeRunning + yearOrder + monthPart + counterPart;
        } else {
            running.setRunningOrder(running.getRunningOrder() + 1);
            runningOrderRepository.save(running);
            String precodeRunning = running.getPrecodeRunning();
            return precodeRunning + yearOrder + monthPart + counterPart;
        }
    }

    public Carts updateCart(Integer customerId, String orderNo) {
        Carts update = cartsRepository.findCartsByCustomerIdAndOrderNo(customerId, orderNo);
        if (update != null) {
            update.setFlagDel("1");
            return cartsRepository.save(update);
        } else {
            throw new RuntimeException("Cart not found");
        }
    }
    
    
    @Transactional
    public Carts reOrder(Integer customerId,Carts carts) {
        Optional<Customers> custOpt = customersRepository.findById(customerId);
        Customers cust = custOpt.orElseThrow(() -> new RuntimeException("Customer not found for ID: " + customerId));
         try {
         carts.setCustomerId(customerId);
         carts.setCompanyId(cust.getCompanyId());
         carts.setCustName(cust.getCustName());
         carts.setCustSurname(cust.getCustSurname());
         carts.setFlagDel("0");
    	 String newOrderNo = generateOrderNo();
    	 carts.setOrderNo(newOrderNo);
    	 LocalDateTime currentDate = LocalDateTime.now();
    	 carts.setCreateDate(currentDate);
         carts.setOrderDate(currentDate);
    	 carts.setStepId(10);
		 return cartsRepository.save(carts);
         } catch (Exception e) {
        	 throw new RuntimeException("Error for Re-Order : " + e);
         }
    }

}
