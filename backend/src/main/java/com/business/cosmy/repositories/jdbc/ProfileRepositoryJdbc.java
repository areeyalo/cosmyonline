package com.business.cosmy.repositories.jdbc;

import com.business.cosmy.dto.DiscountProgressDTO;

public interface ProfileRepositoryJdbc {
    
    DiscountProgressDTO getDiscountProgress(Integer companyId);
    
}
