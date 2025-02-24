package com.business.cosmy.repositories.jdbc;

import java.util.List;

import com.business.cosmy.entity.Contracts;

public interface ContractRepositoryJdbc {

    List<Contracts> findContractsByCompanyId(Integer companyId);
}
