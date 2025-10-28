package com.modernlibrary.spec;

import com.modernlibrary.model.Item;
import com.modernlibrary.model.ItemType;
import org.springframework.data.jpa.domain.Specification;

public class ItemSpecifications {
    public static Specification<Item> hasType(ItemType type) {
        return (root, q, cb) -> type == null ? null : cb.equal(root.get("type"), type);
    }
    public static Specification<Item> hasYear(Integer year) {
        return (root, q, cb) -> year == null ? null : cb.equal(root.get("year"), year);
    }
    public static Specification<Item> hasBranch(String branch) {
        return (root, q, cb) -> (branch == null || branch.isBlank()) ? null : cb.equal(cb.upper(root.get("branch")), branch.toUpperCase());
    }
    public static Specification<Item> queryLike(String qStr) {
        return (root, q, cb) -> {
            if (qStr == null || qStr.isBlank()) return null;
            String like = "%" + qStr.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("title")), like),
                cb.like(cb.lower(root.get("author")), like),
                cb.like(cb.lower(root.get("publisher")), like)
            );
        };
    }
}
