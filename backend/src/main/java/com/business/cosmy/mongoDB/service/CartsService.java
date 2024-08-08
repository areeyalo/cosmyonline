package com.business.cosmy.mongoDB.service;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.entity.RunningOrder;
import com.business.cosmy.entity.Customers;
import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductDetailRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.Product;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.mongoDB.repository.CartsRepository;
import com.business.cosmy.repositories.CustomerRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.ProfileRepository;
import com.business.cosmy.repositories.RunningOrderRepository;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;
import com.business.cosmy.dto.OrderHistoryDTO;

import org.springframework.transaction.annotation.Transactional;

@Service
public class CartsService {

    @Autowired
    private CartsRepository cartsRepository;

    @Autowired
    private ProfileRepository profileRepository;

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
    
    @Autowired
    private CustomerRepository customerRepository;
   

    @Transactional
    public Carts createCustomer(String username, String companyCode, List<ProductRequest> requests) {
    	Customers cust = customerRepository.findByUsernameAndCompanyCode(username, companyCode);
        if (cust == null) {
            throw new RuntimeException("Customers not found for username: " + username + " and companyCode: " + companyCode);
        }

        Profile profile = profileRepository.findProfileByCustId(cust.getId());
        if (profile == null) {
            throw new RuntimeException("Profile not found for username: " + username);
        }

        Carts cart = new Carts();
        cart.setCustomerId(cust.getId());
        cart.setCompanyCode(companyCode);
        cart.setCustName(profile.getCustName());
        cart.setCustSurname(profile.getCustSurname());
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
                ProductImages productImg = productImageRepository.findByProductIdAndImageHeadAndColorCode(
                        request.getProductId(), 1, detailRequest.getColor());
                if (productImg == null) {
                    throw new RuntimeException("Product image not found for productId: " + request.getProductId()
                            + " and color: " + detailRequest.getColor());
                }

                ProductDetail detail = new ProductDetail();
                detail.setColor(productImg.getColorCode());
                detail.setFilePath(productImg.getFilePath());

                List<CartItem> items = new ArrayList<>();
                for (ItemRequest itemRequest : detailRequest.getItems()) {
                    ProductCupSize cupsize = productCupSizeRepository.findByProductIdAndCupAndSize(
                            request.getProductId(), itemRequest.getCup(), itemRequest.getSize());
                    if (cupsize == null) {
                        throw new RuntimeException("Cup size not found for productId: " + request.getProductId()
                                + ", cup: " + itemRequest.getCup() + ", and size: " + itemRequest.getSize());
                    }

                    CartItem item = new CartItem();
                    item.setCup(cupsize.getCup());
                    item.setSize(cupsize.getSize());
                    item.setCupSap(cupsize.getCupSap());
                    item.setSizeSap(cupsize.getSizeSap());
                    item.setReqQty(itemRequest.getReqQty());
                    item.setPrice(cupsize.getPrice());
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


    public Carts getCarts(String username, String companyCode) {
    	Customers customer = customerRepository.findByUsernameAndCompanyCode(username, companyCode);
    	Carts reponse = cartsRepository.findCartsByCustomerIdAndFlagDel(customer.getId(), "0");
        return reponse;
    }

    // เพิ่มมา
    public List<OrderHistoryDTO> findByCustomerId(Integer customerId) {
        return orderHistoryRepositoryJdbc.findByCustomerId(customerId);
        // List<Carts> carts = cartsRepository.findCartsByCustomerIdAndFlagDel(customerId, "0");
        // List<OrderHistoryDTO> orderHistory = new ArrayList<>();

        // for (Carts cart : carts) {
        //     for (Product product : cart.getProducts()) {
        //         for (ProductDetail detail : product.getProductDetails()) {
        //             for (CartItem item : detail.getItems()) {
        //                 OrderHistoryDTO dto = new OrderHistoryDTO();
        //                 dto.setCustId(cart.getCustomerId().toString());
        //                 dto.setOrderNo(cart.getOrderNo());
        //                 dto.setCreatedDate(cart.getCreateDate());
        //                 dto.setProductName(product.getProductName());
        //                 dto.setReqQty(item.getReqQty());

        //                 // Convert Double to BigDecimal for price
        //                 BigDecimal priceBigDecimal = BigDecimal.valueOf(item.getPrice());
        //                 dto.setPrice(priceBigDecimal);

        //                 // Calculate amount
        //                 BigDecimal amount = priceBigDecimal.multiply(BigDecimal.valueOf(item.getReqQty()));
        //                 dto.setAmount(amount);

        //                 dto.setStepId(cart.getStepId());

        //                 orderHistory.add(dto);
        //             }
        //         }
        //     }
        // }

        // return orderHistory;
    }

    public Carts addItem(String username, String companyCode, BigInteger productId, String color, List<ItemRequest> itemRequests) {
    	Customers customer = customerRepository.findByUsernameAndCompanyCode(username, companyCode);
        Optional<Carts> optionalCarts = cartsRepository.findByCustomerIdAndFlagDel(customer.getId(), "0");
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
            System.out.println("Cart not found for customerId: " + customer.getId());
            return null;
        }
    }

    private ProductDetail createNewProductDetail(BigInteger productId, String color, List<ItemRequest> itemRequests) {
        ProductImages productImg = productImageRepository.findByProductIdAndImageHeadAndColorCode(productId, 1, color);
        ProductDetail newProductDetail = new ProductDetail();
        newProductDetail.setColor(color);
        newProductDetail.setFilePath(productImg.getFilePath());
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
                    newItem.setCup(cupsize.getCup());
                    newItem.setSize(cupsize.getSize());
                    newItem.setCupSap(cupsize.getCupSap());
                    newItem.setSizeSap(cupsize.getSizeSap());
                    newItem.setReqQty(itemRequest.getReqQty());
                    newItem.setPrice(cupsize.getPrice());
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

    public Carts updateReqQty(String username, String companyCode, BigInteger productId, String color, List<ItemRequest> itemRequests) {
    	Customers customer = customerRepository.findByUsernameAndCompanyCode(username, companyCode);
        Optional<Carts> optionalCarts = cartsRepository.findByCustomerIdAndFlagDel(customer.getId(), "0");

        if (optionalCarts.isPresent()) {
            Carts cart = optionalCarts.get();

            cart.getProducts().forEach(products -> {
                products.getProductDetails().forEach(productDetail -> {
                    if (products.getProductId().equals(productId) && productDetail.getColor().equals(color)) {
                        productDetail.getItems().forEach(item -> {
                            itemRequests.forEach(itemRequest -> {
                                if (item.getCup().equals(itemRequest.getCup())
                                        && item.getSize().equals(itemRequest.getSize())) {
                                    item.setReqQty(itemRequest.getReqQty());
                                }
                            });
                        });
                    }
                });
            });

            return cartsRepository.save(cart);
        } else {
            throw new RuntimeException("Cart not found");
        }
    }

    @Transactional
    public void removeItem(String username, String companyCode, BigInteger productId, String color, String cup, String size) {
    	Customers customer = customerRepository.findByUsernameAndCompanyCode(username, companyCode);
        Optional<Carts> optionalCart = cartsRepository.findByCustomerIdAndFlagDel(customer.getId(), "0");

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

    public Carts updateCart(String username, String companyCode, String orderNo) {
    	Customers customer = customerRepository.findByUsernameAndCompanyCode(username, companyCode);
        Carts update = cartsRepository.findCartsByCustomerIdAndOrderNo(customer.getId(), orderNo);
        if (update != null) {
            update.setFlagDel("1");
            return cartsRepository.save(update);
        } else {
            throw new RuntimeException("Cart not found");
        }
    }

}
