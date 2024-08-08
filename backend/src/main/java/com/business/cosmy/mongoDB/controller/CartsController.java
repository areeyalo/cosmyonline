package com.business.cosmy.mongoDB.controller;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.service.CartsService;
import com.business.cosmy.services.OrderHistoryService;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/carts")
public class CartsController {

    @Autowired
    private CartsService cartsService;

    @Autowired
    private OrderHistoryService orderHistoryService;

    @PostMapping("/create/carts/{customerId}")
    public ResponseEntity<Carts> createCarts(@PathVariable("customerId") Integer customerId, @RequestBody List<ProductRequest> requests) {
        Carts carts = cartsService.createCustomer(customerId, requests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Carts>> getCartsByCustomerId(@PathVariable("customerId") Integer customerId) {
        List<Carts> customers = cartsService.getCartsByCustomerId(customerId, "0");
        return ResponseEntity.ok(customers);
    }

    @PostMapping("/{customerId}/products/{productId}/color/{color}/items")
    public ResponseEntity<Carts> addItem(@PathVariable Integer customerId,
                                         @PathVariable BigInteger productId,
                                         @PathVariable String color,
                                         @RequestBody List<ItemRequest> itemRequests) {
        Carts updatedCart = cartsService.addItem(customerId, productId, color, itemRequests);
        if (updatedCart != null) {
            return ResponseEntity.ok(updatedCart);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    @PutMapping("/updateqty/{customerId}/products/{productId}/color/{color}/items")
    public ResponseEntity<Carts> updateReqQty(
            @PathVariable("customerId") Integer customerId,
            @PathVariable("productId") BigInteger productId,
            @PathVariable("color") String color,
            @RequestBody List<ItemRequest> itemRequests) {

        Carts carts = cartsService.updateReqQty(customerId, productId, color, itemRequests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @DeleteMapping("/removeItem/{customerId}/products/{productId}/color/{color}/items")
    public void removeItem(@PathVariable("customerId") Integer customerId,
                           @PathVariable("productId") BigInteger productId,
                           @PathVariable("color") String color,
                           @RequestParam String cup,
                           @RequestParam String size) {
        cartsService.removeItem(customerId, productId, color, cup, size);
    }
    
    @PutMapping("/updateCarts/{customerId}/orderNo/{orderNo}")
    public ResponseEntity<Carts> updateCart(
            @PathVariable("customerId") Integer customerId,
            @PathVariable("orderNo") String orderNo) {

        Carts carts = cartsService.updateCart(customerId, orderNo);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @GetMapping("/orderHistory/{customerId}")
    public ResponseEntity<List<OrderHistoryDTO>> findByCustomerId(@PathVariable("customerId") Integer customerId) {
        List<OrderHistoryDTO> customers = orderHistoryService.findByCustomerId(customerId); //ใช้ service ให้ถูก
        return ResponseEntity.ok(customers);
    }


}




// package com.business.cosmy.mongoDB.controller;

// import java.math.BigInteger;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.DeleteMapping;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.PutMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.RestController;

// import com.business.cosmy.dto.OrderHistoryDTO;
// import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
// //import com.business.cosmy.mongoDB.dto.payload.request.ProductDetailRequest;
// import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
// import com.business.cosmy.mongoDB.entity.Carts;
// import com.business.cosmy.mongoDB.service.CartsService;

// @RestController
// @CrossOrigin(origins = "*", allowedHeaders = "*")
// @RequestMapping("/api/carts")
// public class CartsController {

//     @Autowired
//     private CartsService cartsService;

//     @PostMapping("/create/carts/{customerId}")
//     public ResponseEntity<Carts> createCarts(@PathVariable("customerId") Integer customerId, @RequestBody List<ProductRequest> requests) {
//         Carts carts = cartsService.createCustomer(customerId, requests);
//         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
//     }

//     @GetMapping("/customer/{customerId}")
//     public ResponseEntity<List<Carts>> getCartsByCustomerId(@PathVariable("customerId") Integer customerId) {
//         List<Carts> customers = cartsService.getCartsByCustomerId(customerId,"0");
//         return ResponseEntity.ok(customers);
//     }

//     // @PostMapping("/{customerId}/products")
//     // public void addProductDetail(@PathVariable Integer customerId, @RequestBody ProductDetail newProductDetail) {
//     //     cartsService.addProductDetail(customerId, newProductDetail);
//     // }

//     @PostMapping("/{customerId}/products/{productId}/color/{color}/items")
//     public ResponseEntity<Carts> addItem(@PathVariable Integer customerId,
//                                          @PathVariable BigInteger productId,
//                                          @PathVariable String color,
//                                          @RequestBody List<ItemRequest> itemRequests) {
//         Carts updatedCart = cartsService.addItem(customerId, productId, color, itemRequests);
//         if (updatedCart != null) {
//             return ResponseEntity.ok(updatedCart);
//         } else {
//             return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
//         }
//     }
    
//     @PutMapping("/updateqty/{customerId}/products/{productId}/color/{color}/items")
//     public ResponseEntity<Carts> updateReqQty(
//             @PathVariable("customerId") Integer customerId,
//             @PathVariable("productId") BigInteger productId,
//             @PathVariable("color") String color,
//             @RequestBody List<ItemRequest> itemRequests) {

//         Carts carts = cartsService.updateReqQty(customerId, productId, color, itemRequests);
//         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
//     }


//     @DeleteMapping("/removeItem/{customerId}/products/{productId}/color/{color}/items")
//     public void removeItem(@PathVariable("customerId") Integer customerId,
//             @PathVariable("productId") BigInteger productId,
//             @PathVariable("color") String color,
//             @RequestParam String cup,
//             @RequestParam String size) {
//     	cartsService.removeItem(customerId, productId, color, cup, size);
//     }
    
//     @PutMapping("/updateCarts/{customerId}/orderNo/{orderNo}")
//     public ResponseEntity<Carts> updateCart(
//             @PathVariable("customerId") Integer customerId,
//             @PathVariable("orderNo") String orderNo) {

//         Carts carts = cartsService.updateCart(customerId, orderNo);
//         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
//     }

//     // ใช้เมธอดนี้ในการดึงข้อมูลประวัติการสั่งซื้อ
//     @GetMapping("/customer/{customerId}")
//     public ResponseEntity<List<OrderHistoryDTO>> findByCustomerId(@PathVariable("customerId") Integer customerId) {
//         List<OrderHistoryDTO> customers = cartsService.findByCustomerId(customerId);
//         return ResponseEntity.ok(customers);
//     }


// }







// package com.business.cosmy.mongoDB.controller;

// import java.math.BigInteger;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.DeleteMapping;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.PutMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.RestController;

// import com.business.cosmy.dto.OrderHistoryDTO;
// import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
// import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
// import com.business.cosmy.mongoDB.entity.Carts;
// import com.business.cosmy.mongoDB.service.CartsService;
// import com.business.cosmy.services.OrderHistoryService;

// @RestController
// @CrossOrigin(origins = "*", allowedHeaders = "*")
// @RequestMapping("/api/carts")
// public class CartsController {

//     @Autowired
//     private CartsService cartsService;

//     @Autowired
//     private OrderHistoryService orderHistoryService;

//     @PostMapping("/create/carts/{customerId}")
//     public ResponseEntity<Carts> createCarts(@PathVariable("customerId") Integer customerId, @RequestBody List<ProductRequest> requests) {
//         Carts carts = cartsService.createCustomer(customerId, requests);
//         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
//     }

//     @GetMapping("/customer/{customerId}")
//     public ResponseEntity<List<Carts>> getCartsByCustomerId(@PathVariable("customerId") Integer customerId) {
//         List<Carts> customers = cartsService.getCartsByCustomerId(customerId, "0");
//         return ResponseEntity.ok(customers);
//     }

//     @PostMapping("/{customerId}/products/{productId}/color/{color}/items")
//     public ResponseEntity<Carts> addItem(@PathVariable Integer customerId,
//                                          @PathVariable BigInteger productId,
//                                          @PathVariable String color,
//                                          @RequestBody List<ItemRequest> itemRequests) {
//         Carts updatedCart = cartsService.addItem(customerId, productId, color, itemRequests);
//         if (updatedCart != null) {
//             return ResponseEntity.ok(updatedCart);
//         } else {
//             return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
//         }
//     }
    
//     @PutMapping("/updateqty/{customerId}/products/{productId}/color/{color}/items")
//     public ResponseEntity<Carts> updateReqQty(
//             @PathVariable("customerId") Integer customerId,
//             @PathVariable("productId") BigInteger productId,
//             @PathVariable("color") String color,
//             @RequestBody List<ItemRequest> itemRequests) {

//         Carts carts = cartsService.updateReqQty(customerId, productId, color, itemRequests);
//         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
//     }

//     @DeleteMapping("/removeItem/{customerId}/products/{productId}/color/{color}/items")
//     public void removeItem(@PathVariable("customerId") Integer customerId,
//                            @PathVariable("productId") BigInteger productId,
//                            @PathVariable("color") String color,
//                            @RequestParam String cup,
//                            @RequestParam String size) {
//         cartsService.removeItem(customerId, productId, color, cup, size);
//     }
    
//     @PutMapping("/updateCarts/{customerId}/orderNo/{orderNo}")
//     public ResponseEntity<Carts> updateCart(
//             @PathVariable("customerId") Integer customerId,
//             @PathVariable("orderNo") String orderNo) {

//         Carts carts = cartsService.updateCart(customerId, orderNo);
//         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
//     }

//     @GetMapping("/orderHistory/{customerId}")
//     public ResponseEntity<List<OrderHistoryDTO>> findByCustomerId(@PathVariable("customerId") Integer customerId) {
//         List<OrderHistoryDTO> customers = orderHistoryService.findByCustomerId(customerId); //ใช้ service ให้ถูก
//         return ResponseEntity.ok(customers);
//     }

//     // @GetMapping("/orderHistory/{username}")
//     // public ResponseEntity<List<OrderHistoryDTO>> findByUsername(@PathVariable("username") String username) {
//     //     List<OrderHistoryDTO> usernames = orderHistoryService.findByUsername(username, role); //ใช้ service ให้ถูก
//     //     return ResponseEntity.ok(usernames);
//     // }


// }




// // package com.business.cosmy.mongoDB.controller;

// // import java.math.BigInteger;
// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.http.HttpStatus;
// // import org.springframework.http.ResponseEntity;
// // import org.springframework.web.bind.annotation.CrossOrigin;
// // import org.springframework.web.bind.annotation.DeleteMapping;
// // import org.springframework.web.bind.annotation.GetMapping;
// // import org.springframework.web.bind.annotation.PathVariable;
// // import org.springframework.web.bind.annotation.PostMapping;
// // import org.springframework.web.bind.annotation.PutMapping;
// // import org.springframework.web.bind.annotation.RequestBody;
// // import org.springframework.web.bind.annotation.RequestMapping;
// // import org.springframework.web.bind.annotation.RequestParam;
// // import org.springframework.web.bind.annotation.RestController;

// // import com.business.cosmy.dto.OrderHistoryDTO;
// // import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
// // //import com.business.cosmy.mongoDB.dto.payload.request.ProductDetailRequest;
// // import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
// // import com.business.cosmy.mongoDB.entity.Carts;
// // import com.business.cosmy.mongoDB.service.CartsService;

// // @RestController
// // @CrossOrigin(origins = "*", allowedHeaders = "*")
// // @RequestMapping("/api/carts")
// // public class CartsController {

// //     @Autowired
// //     private CartsService cartsService;

// //     @PostMapping("/create/carts/{customerId}")
// //     public ResponseEntity<Carts> createCarts(@PathVariable("customerId") Integer customerId, @RequestBody List<ProductRequest> requests) {
// //         Carts carts = cartsService.createCustomer(customerId, requests);
// //         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
// //     }

// //     @GetMapping("/customer/{customerId}")
// //     public ResponseEntity<List<Carts>> getCartsByCustomerId(@PathVariable("customerId") Integer customerId) {
// //         List<Carts> customers = cartsService.getCartsByCustomerId(customerId,"0");
// //         return ResponseEntity.ok(customers);
// //     }

// //     // @PostMapping("/{customerId}/products")
// //     // public void addProductDetail(@PathVariable Integer customerId, @RequestBody ProductDetail newProductDetail) {
// //     //     cartsService.addProductDetail(customerId, newProductDetail);
// //     // }

// //     @PostMapping("/{customerId}/products/{productId}/color/{color}/items")
// //     public ResponseEntity<Carts> addItem(@PathVariable Integer customerId,
// //                                          @PathVariable BigInteger productId,
// //                                          @PathVariable String color,
// //                                          @RequestBody List<ItemRequest> itemRequests) {
// //         Carts updatedCart = cartsService.addItem(customerId, productId, color, itemRequests);
// //         if (updatedCart != null) {
// //             return ResponseEntity.ok(updatedCart);
// //         } else {
// //             return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
// //         }
// //     }
    
// //     @PutMapping("/updateqty/{customerId}/products/{productId}/color/{color}/items")
// //     public ResponseEntity<Carts> updateReqQty(
// //             @PathVariable("customerId") Integer customerId,
// //             @PathVariable("productId") BigInteger productId,
// //             @PathVariable("color") String color,
// //             @RequestBody List<ItemRequest> itemRequests) {

// //         Carts carts = cartsService.updateReqQty(customerId, productId, color, itemRequests);
// //         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
// //     }


// //     @DeleteMapping("/removeItem/{customerId}/products/{productId}/color/{color}/items")
// //     public void removeItem(@PathVariable("customerId") Integer customerId,
// //             @PathVariable("productId") BigInteger productId,
// //             @PathVariable("color") String color,
// //             @RequestParam String cup,
// //             @RequestParam String size) {
// //     	cartsService.removeItem(customerId, productId, color, cup, size);
// //     }
    
// //     @PutMapping("/updateCarts/{customerId}/orderNo/{orderNo}")
// //     public ResponseEntity<Carts> updateCart(
// //             @PathVariable("customerId") Integer customerId,
// //             @PathVariable("orderNo") String orderNo) {

// //         Carts carts = cartsService.updateCart(customerId, orderNo);
// //         return ResponseEntity.status(HttpStatus.CREATED).body(carts);
// //     }

// //     // ใช้เมธอดนี้ในการดึงข้อมูลประวัติการสั่งซื้อ
// //     @GetMapping("/customer/{customerId}")
// //     public ResponseEntity<List<OrderHistoryDTO>> findByCustomerId(@PathVariable("customerId") Integer customerId) {
// //         List<OrderHistoryDTO> customers = cartsService.findByCustomerId(customerId);
// //         return ResponseEntity.ok(customers);
// //     }


// // }
