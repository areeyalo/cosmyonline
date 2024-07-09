package com.business.cosmy.mongoDB.service;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductDetailRequest;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.mongoDB.repository.CartsRepository;
import com.business.cosmy.repositories.ProductCupSizeRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.ProfileRepository;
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

    public Carts createCustomer(Integer customerId, List<ProductDetailRequest> requests) {
        Profile profile = profileRepository.findByCustId(customerId);
        if (profile != null) {
            Carts cart = new Carts();
            cart.setCustomerId(profile.getCustId());
            cart.setCustName(profile.getNameEn());
            cart.setCustPhone(profile.getPhoneNo());

            List<ProductDetail> details = new ArrayList<>();
            for (ProductDetailRequest request : requests) {
                Products product = productRepository.findProductByProductId(request.getProductId());
                ProductImages productImg = productImageRepository
                        .findByProductIdAndImageHeadAndColorCode(request.getProductId(), 1, request.getColor());
                if (product != null) {
                    ProductDetail detail = new ProductDetail();
                    detail.setProductId(productImg.getProductId());
                    detail.setProductName(product.getProductName());
                    detail.setColor(productImg.getColorCode());
                    detail.setFilePath(productImg.getFilePath());

                    List<CartItem> items = new ArrayList<>();
                    for (ItemRequest itemRequest : request.getItems()) {
                        ProductCupSize cupsize = productCupSizeRepository.findByProductIdAndCupAndSize(
                                request.getProductId(), itemRequest.getCup(), itemRequest.getSize());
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
                } else {
                    throw new RuntimeException("Product not found for productId: " + request.getProductId()
                            + " and color: " + request.getColor());
                }
            }
            cart.setProductDetails(details);

            return cartsRepository.save(cart);
        } else {
            throw new RuntimeException("Profile not found for customerId: " + customerId);
        }
    }

    public List<Carts> getCartsByCustomerId(Integer customerId) {
        return cartsRepository.findCartsByCustomerId(customerId);
    }

    // public void addProductDetail(Integer customerId, ProductDetail newProductDetail) {
    //     Optional<Carts> optionalCarts = cartsRepository.findByCustomerId(customerId);
    //     if (optionalCarts.isPresent()) {
    //         Carts carts = optionalCarts.get();
    //         carts.getProductDetails().add(newProductDetail);
    //         cartsRepository.save(carts);
    //     } else {

    //         System.out.println("Cart not found for customerId: " + customerId);
    //     }
    // }

    public void addItem(Integer customerId, BigInteger productId, String color, List<ItemRequest> itemRequests) {
        Optional<Carts> optionalCarts = cartsRepository.findByCustomerId(customerId);
        if (optionalCarts.isPresent()) {
            Carts carts = optionalCarts.get();
            boolean productDetailExists = false;

            for (ProductDetail productDetail : carts.getProductDetails()) {
                if (productDetail.getProductId().equals(productId) && productDetail.getColor().equals(color)) {
                    List<CartItem> items = new ArrayList<>();

                    for (ItemRequest itemRequest : itemRequests) {
                        ProductCupSize cupsize = productCupSizeRepository.findByProductIdAndCupAndSize(productId,
                                itemRequest.getCup(), itemRequest.getSize());
                        if (cupsize != null) {
                            CartItem item = new CartItem();
                            item.setCup(cupsize.getCup());
                            item.setSize(cupsize.getSize());
                            item.setCupSap(cupsize.getCupSap());
                            item.setSizeSap(cupsize.getSizeSap());
                            item.setReqQty(itemRequest.getReqQty());
                            item.setPrice(cupsize.getPrice());
                            items.add(item);
                        } else {
                            System.out.println("ProductCupSize not found for productId: " + productId + ", cup: "
                                    + itemRequest.getCup() + ", size: " + itemRequest.getSize());
                        }
                    }
                    productDetail.getItems().addAll(items);
                    cartsRepository.save(carts);
                    productDetailExists = true;
                    break;
                }
            }
            if (!productDetailExists) {

                Products product = productRepository.findProductByProductId(productId);
                ProductImages productImg = productImageRepository.findByProductIdAndImageHeadAndColorCode(productId, 1,
                        color);
                ProductDetail newProductDetail = new ProductDetail();
                newProductDetail.setProductId(productId);
                newProductDetail.setProductName(product.getProductName());
                newProductDetail.setColor(color);
                newProductDetail.setFilePath(productImg.getFilePath());
                List<CartItem> items = new ArrayList<>();

                for (ItemRequest itemRequest : itemRequests) {
                    ProductCupSize cupsize = productCupSizeRepository.findByProductIdAndCupAndSize(productId,
                            itemRequest.getCup(), itemRequest.getSize());
                    if (cupsize != null) {
                        CartItem item = new CartItem();
                        item.setCup(cupsize.getCup());
                        item.setSize(cupsize.getSize());
                        item.setCupSap(cupsize.getCupSap());
                        item.setSizeSap(cupsize.getSizeSap());
                        item.setReqQty(itemRequest.getReqQty());
                        item.setPrice(cupsize.getPrice());
                        items.add(item);
                    } else {
                        System.out.println("ProductCupSize not found for productId: " + productId + ", cup: "
                                + itemRequest.getCup() + ", size: " + itemRequest.getSize());
                    }
                }
                newProductDetail.setItems(items);
                carts.getProductDetails().add(newProductDetail);
                cartsRepository.save(carts);
            }
        } else {
            System.out.println("Cart not found for customerId: " + customerId);
        }
    }
    
    public Carts updateReqQty(Integer customerId, BigInteger productId, String color, List<ItemRequest> itemRequests) {
        Optional<Carts> optionalCarts = cartsRepository.findByCustomerId(customerId);

        if (optionalCarts.isPresent()) {
            Carts cart = optionalCarts.get();

            cart.getProductDetails().forEach(productDetail -> {
                if (productDetail.getProductId().equals(productId) && productDetail.getColor().equals(color)) {
                    productDetail.getItems().forEach(item -> {
                        itemRequests.forEach(itemRequest -> {
                            if (item.getCup().equals(itemRequest.getCup()) && item.getSize().equals(itemRequest.getSize())) {
                                item.setReqQty(itemRequest.getReqQty());
                            }
                        });
                    });
                }
            });

            return cartsRepository.save(cart);
        } else {
            throw new RuntimeException("Cart not found");
        }
    }
    
    @Transactional
    public void removeItem(Integer customerId, BigInteger productId, String color, String cup, String size) {
        Optional<Carts> optionalCart = cartsRepository.findByCustomerId(customerId);

        if (optionalCart.isPresent()) {
            Carts cart = optionalCart.get();
            List<ProductDetail> productDetailsList = cart.getProductDetails();

            productDetailsList.forEach(productDetail -> {
                if (productDetail.getProductId().equals(productId) && productDetail.getColor().equals(color)) {
                    List<CartItem> items = productDetail.getItems();

                    items.removeIf(item -> item.getCup().equals(cup) && item.getSize().equals(size));
                }
            });

            cartsRepository.save(cart);
        } else {
            throw new RuntimeException("Cart not found");
        }
    }
}
