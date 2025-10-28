package com.modernlibrary.repo;

import com.modernlibrary.model.Item;
import com.modernlibrary.model.ItemType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ItemRepository extends JpaRepository<Item, Long>, JpaSpecificationExecutor<Item> {
    long countByType(ItemType type);
}
