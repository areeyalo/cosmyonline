package com.business.cosmy.services;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ProductColorDTO;
import com.business.cosmy.entity.ColorHex;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.repositories.ColorHexRepository;
import com.business.cosmy.repositories.ProductImageRepository;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;
import com.business.cosmy.secondEntity.TwcMaterialAllDTO;
import com.business.cosmy.secondRepositories.jdbc.TwcMaterialRepositoryJdbc;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.apache.commons.lang3.StringUtils;

@Service
public class ProductService {
    @Autowired
    ProductRepository productRepository;

    @PersistenceContext
    private EntityManager entityManager;

    @Autowired
    private TwcMaterialRepositoryJdbc twcMaterialRepositoryJdbc;

    @Autowired
    private ProductImageRepository productImageRepository;

    @Autowired
    ProductRepositoryJdbc productRepositoryJdbc;

    @Autowired
    ColorHexRepository colorHexRepository;

    public List<Products> getAllProducts(String flag_del, Integer productTypeId, String keyword, Integer pageNo,
            Integer pageSize,
            String sortBy) {
        Pageable paging = PageRequest.of(pageNo, pageSize, Sort.by(sortBy));
        List<Products> pagedResult = new ArrayList<Products>();
        // enable product image flag = 0 only
        Session session = entityManager.unwrap(Session.class);
        session.enableFilter("filterFlag");

        pagedResult = productRepository.findByFlagDelAndProductTypeIdAndProductNameContainingIgnoreCase("0", productTypeId, keyword, paging);
      
        for (Products pd : pagedResult) {
            TwcMaterialAllDTO matetial = twcMaterialRepositoryJdbc.findMaterialByItemCode(pd.getProductName());
            if (matetial != null) {
                pd.setMaterial(matetial);
            } else {
                pd.setMaterial(null);
            }
        }

        if (pagedResult.size() > 0) {
            return pagedResult;
        } else {
            return new ArrayList<Products>();
        }
    }

    public Integer countTotal(String flag_del) {
        Integer totalRow = 0;
        totalRow = productRepository.findByFlagDel(flag_del).size();
        return totalRow;
    }

    public Integer countTotalbyProductTypeId(String flag_del, Integer productGroupId) {
        Integer totalRow = 0;
        // totalRow = productRepository.findByFlagDel(flag_del).size();
        totalRow = productRepository.findByFlagDelAndProductTypeId(flag_del, productGroupId)
                .size();
        return totalRow;
    }

    public Integer countTotalbyProductTypeIdAndProductName(String flag_del, Integer productTypeId, String keyword) {
        Integer totalRow = 0;
        // totalRow = productRepository.findByFlagDel(flag_del).size();
        totalRow = productRepository.findByFlagDelAndProductTypeIdAndProductNameContainingIgnoreCase(flag_del, productTypeId, keyword)
                .size();
        return totalRow;
    }

    public Products findProductByProductId(BigInteger productId) {
        Products product = productRepository.findProductByProductId(productId);
        return product;
    }

    public List<ProductColorDTO> getProductColors(BigInteger productId) {
        List<ProductColorDTO> response = new ArrayList<>();
        List<ProductColorDTO> product = productRepositoryJdbc.findColorProductMaster(productId);

        for (ProductColorDTO dbProduct : product) {
            TwcMaterialAllDTO colorCode = twcMaterialRepositoryJdbc.findColorByItemCodeAndColorCode(
                    dbProduct.getProductName(), dbProduct.getColorSap());
            if (colorCode != null) {
                ColorHex hexColorCode = colorHexRepository.findColorHexByColorCode(
                        colorCode.getColorCode());

                if (hexColorCode != null) {
                    ProductColorDTO res = new ProductColorDTO();
                    res.setColorCode(colorCode.getColorCode());
                    res.setHexColorCode(hexColorCode.getColorCodeHex());

                    response.add(res);
                }
            }
        }
        return response;
    }

}
