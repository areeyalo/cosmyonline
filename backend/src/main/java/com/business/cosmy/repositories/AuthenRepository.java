package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.Customers;
import java.util.List;

public interface AuthenRepository extends JpaRepository<Customers, Integer> {

    List<Customers> findByUsername(String username);

    List<Customers> findByEmailAndFlagDel(String email, String flagDel);

}
