package com.business.cosmy.repositories.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.business.cosmy.dto.DiscountProgressDTO;
import com.business.cosmy.entity.Contracts;
import com.business.cosmy.entity.DiscountRate;
import com.business.cosmy.repositories.jdbc.ContractRepositoryJdbc;
import com.business.cosmy.repositories.jdbc.DiscountRateRepository;
import com.business.cosmy.repositories.jdbc.ProfileRepositoryJdbc;
import com.business.cosmy.repositories.jdbc.TotalOrderDiscountedRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class ProfileRepositoryJdbcImpl implements ProfileRepositoryJdbc {

    @Autowired
    ContractRepositoryJdbc contractRepositoryJdbc;

    @Autowired
    DiscountRateRepository discountRateRepository;

    @Autowired
    TotalOrderDiscountedRepositoryJdbc totalOrderDiscountedRepositoryJdbc;

    @Override
    public DiscountProgressDTO getDiscountProgress(Integer companyId) {
        DiscountProgressDTO result = new DiscountProgressDTO();
        Double currentDiscountRate = 0.00;
        Integer currentQty = 0;
        Integer maxItemQty = 0;
        Double percentResult = 0.00;
        try {
            // find contracts
            List<Contracts> contracts = contractRepositoryJdbc.findContractsByCompanyId(companyId);
            if (contracts.size() > 0) {
                result.setContractStart(contracts.get(0).getContractStart());
                result.setContractEnd(contracts.get(0).getContractEnd());
                result.setPostpone(contracts.get(0).getPostponeFlag());
                // contract should have 1
                Integer contract_id = contracts.get(0).getContractId() == null ? 0 : contracts.get(0).getContractId();

                if (contract_id != 0) {
                    // find current discount rate
                    List<DiscountRate> data = discountRateRepository.getCurrentDiscountRatebyContractId(contract_id);
                    if (data.size() > 0) {
                        currentDiscountRate = data.get(0).getDiscPerRate() == null ? 0.00
                                : data.get(0).getDiscPerRate();
                    }

                    // find max item in contracts
                    maxItemQty = discountRateRepository.getMaxItemQtybyContractId(contract_id);
                    // get total current qty
                    currentQty = totalOrderDiscountedRepositoryJdbc.getTotalItemByContractId(contract_id);
                    currentQty = currentQty == null ? 0 : currentQty;

                    if (maxItemQty != null && maxItemQty != 0 && currentQty != null) {
                        Double discountRatePercent = currentQty * 100 / maxItemQty.doubleValue();
                        percentResult = Math.round(discountRatePercent * 100.0) / 100.0;
                    }

                }
            }

            result.setCurrentQty(currentQty);
            result.setTotalQty(maxItemQty);
            result.setCurrentDiscountrate(currentDiscountRate);
            result.setCurrentDiscountpercent(percentResult);
        } catch (Exception e) {
            new RuntimeException("Error: " + e.getMessage());
        }

        return result;

    }

}
