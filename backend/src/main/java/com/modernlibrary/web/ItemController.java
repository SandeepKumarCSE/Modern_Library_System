package com.modernlibrary.web;

import com.modernlibrary.model.Item;
import com.modernlibrary.model.ItemType;
import com.modernlibrary.service.ItemService;
import com.modernlibrary.spec.ItemSpecifications;
import jakarta.validation.Valid;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {
    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @PostMapping
    public ResponseEntity<Item> create(@Valid @RequestBody Item item) {
        return ResponseEntity.ok(itemService.create(item));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Item> get(@PathVariable Long id) {
        return itemService.get(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<Item>> list(
            @RequestParam(required = false) ItemType type,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) String branch,
            @RequestParam(required = false, name = "q") String query
    ) {
        Specification<Item> spec = Specification.where(null);
        if (type != null) spec = spec.and(ItemSpecifications.hasType(type));
        if (year != null) spec = spec.and(ItemSpecifications.hasYear(year));
        if (branch != null && !branch.isBlank()) spec = spec.and(ItemSpecifications.hasBranch(branch));
        if (query != null && !query.isBlank()) spec = spec.and(ItemSpecifications.queryLike(query));
        return ResponseEntity.ok(itemService.list(spec));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Item> update(@PathVariable Long id, @RequestBody Item patch) {
        return ResponseEntity.ok(itemService.update(id, patch));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        itemService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
