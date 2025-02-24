package com.business.cosmy.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.business.cosmy.entity.Customers;

@Repository
public interface UserRepository extends JpaRepository<Customers, Integer> {

    Optional<Customers> findByUsername(String username);
}
