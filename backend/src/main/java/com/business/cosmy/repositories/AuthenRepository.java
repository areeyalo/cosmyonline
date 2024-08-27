package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.Customers;
import java.util.List;
import java.util.Optional;

public interface AuthenRepository extends JpaRepository<Customers, Integer> {

    Optional<Customers> findByUsername(String username);

    List<Customers> findByEmailAndFlagDel(String email, String flagDel);

}
