package com.business.cosmy.repositories;
import org.springframework.data.jpa.repository.JpaRepository;
import com.business.cosmy.entity.Users;

import java.util.List;


public interface AuthenRepository extends JpaRepository<Users, Integer> {

    List<Users> findByUsername(String username);
    List<Users> findByEmailAndFlagDel(String email, String flagDel);
   // String updatePassword(String email, String passwordHash);

}
