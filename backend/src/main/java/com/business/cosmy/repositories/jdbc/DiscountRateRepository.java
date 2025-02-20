package com.business.cosmy.repositories.jdbc;

import java.util.List;

import com.business.cosmy.entity.DiscountRate;

public interface DiscountRateRepository {

    List<DiscountRate> getCurrentDiscountRatebyContractId(Integer contractId);

    Integer getMaxItemQtybyContractId(Integer contactId);
}
