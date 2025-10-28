package com.modernlibrary.service;

import com.modernlibrary.model.Item;
import com.modernlibrary.model.ItemType;
import com.modernlibrary.repo.ItemRepository;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ItemService {
    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public Item create(Item item) {
        if (item.getCopiesAvailable() == null) item.setCopiesAvailable(0);
        if (item.getCopiesTotal() == null) item.setCopiesTotal(0);
        return itemRepository.save(item);
    }

    public Optional<Item> get(Long id) { return itemRepository.findById(id); }

    public List<Item> list(Specification<Item> spec) {
        if (spec == null) return itemRepository.findAll();
        return itemRepository.findAll(spec);
    }

    public Item update(Long id, Item patch) {
        return itemRepository.findById(id).map(existing -> {
            if (patch.getType() != null) existing.setType(patch.getType());
            if (patch.getTitle() != null) existing.setTitle(patch.getTitle());
            if (patch.getAuthor() != null) existing.setAuthor(patch.getAuthor());
            if (patch.getPublisher() != null) existing.setPublisher(patch.getPublisher());
            if (patch.getYear() != null) existing.setYear(patch.getYear());
            if (patch.getBranch() != null) existing.setBranch(patch.getBranch());
            if (patch.getIsbn() != null) existing.setIsbn(patch.getIsbn());
            if (patch.getCoverUrl() != null) existing.setCoverUrl(patch.getCoverUrl());
            if (patch.getCopiesTotal() != null) existing.setCopiesTotal(patch.getCopiesTotal());
            if (patch.getCopiesAvailable() != null) existing.setCopiesAvailable(patch.getCopiesAvailable());
            return itemRepository.save(existing);
        }).orElseThrow();
    }

    @Transactional
    public void delete(Long id) { itemRepository.deleteById(id); }

    public long countByType(ItemType type) { return itemRepository.countByType(type); }
}
