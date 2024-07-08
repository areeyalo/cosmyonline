package com.business.cosmy.repositories.jdbc;
import java.util.List;

import com.business.cosmy.entity.ResetPassword;



public interface ResetPasswordRepositoryJdbc {

    List<ResetPassword> findValidCode(String email , String code);
}
