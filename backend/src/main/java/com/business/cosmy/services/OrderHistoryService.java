// package com.business.cosmy.services;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;
// import org.springframework.web.bind.annotation.RequestMapping;


// import com.business.cosmy.dto.OrderHistoryDTO;
// import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

// @Service
// @RequestMapping("/api/carts")
// public class OrderHistoryService {

//     @Autowired
//     private OrderHistoryRepositoryJdbc orderHistoryRepositoryJdbc;

//     @GetMapping("/customer/{custId}")
//     public List<OrderHistoryDTO> getOrderHistoryByCustomerId(@PathVariable String custId) {
//         return orderHistoryRepositoryJdbc.findByCustomerId(custId);
//     }

// }


// แบบดั้งเดิม
package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

@Service
public class OrderHistoryService {

    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;

    public List<OrderHistoryDTO> findByCustomerId(Integer custId) { //แก้ตรงนี้ไป จาก sting-> integer
        return orderHistoryRepositoryjdbc.findByCustomerId(custId);
    }
}



// // package com.business.cosmy.services;

// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.stereotype.Service;
// // import org.springframework.web.bind.annotation.GetMapping;
// // import org.springframework.web.bind.annotation.PathVariable;
// // import org.springframework.web.bind.annotation.RequestMapping;


// // import com.business.cosmy.dto.OrderHistoryDTO;
// // import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

// // @Service
// // @RequestMapping("/api/carts")
// // public class OrderHistoryService {

// //     @Autowired
// //     private OrderHistoryRepositoryJdbc orderHistoryRepositoryJdbc;

// //     @GetMapping("/customer/{custId}")
// //     public List<OrderHistoryDTO> getOrderHistoryByCustomerId(@PathVariable String custId) {
// //         return orderHistoryRepositoryJdbc.findByCustomerId(custId);
// //     }

// // }


// // แบบดั้งเดิม
// package com.business.cosmy.services;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.business.cosmy.dto.OrderHistoryDTO;
// import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

// @Service
// public class OrderHistoryService {

//     @Autowired
//     private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;

//     public List<OrderHistoryDTO> findByCustomerId(Integer custId) { //แก้ตรงนี้ไป จาก sting-> integer
//         return orderHistoryRepositoryjdbc.findByCustomerId(custId);
//     }

//     // public List<OrderHistoryDTO> findByUsername(String username, String role) { //แก้ตรงนี้ไป จาก sting-> integer
//     //     return orderHistoryRepositoryjdbc.findByUsername(username, role);
//     // }
// }
