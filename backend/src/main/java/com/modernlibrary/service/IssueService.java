package com.modernlibrary.service;

import com.modernlibrary.model.Issue;
import com.modernlibrary.model.Item;
import com.modernlibrary.repo.IssueRepository;
import com.modernlibrary.repo.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class IssueService {
    private final IssueRepository issueRepository;
    private final ItemRepository itemRepository;

    public IssueService(IssueRepository issueRepository, ItemRepository itemRepository) {
        this.issueRepository = issueRepository;
        this.itemRepository = itemRepository;
    }

    public List<Issue> listActive() { return issueRepository.findByReturnedAtIsNull(); }
    public List<Issue> listReturned() { return issueRepository.findByReturnedAtIsNotNull(); }

    @Transactional
    public Issue issue(Long itemId, String regNo, String name, String year, String branch) {
        Item item = itemRepository.findById(itemId).orElseThrow();
        if (item.getCopiesAvailable() <= 0) throw new IllegalStateException("Item not available");
        item.setCopiesAvailable(item.getCopiesAvailable() - 1);
        itemRepository.save(item);

        Issue issue = new Issue();
        issue.setItem(item);
        issue.setStudentRegNo(regNo);
        issue.setStudentName(name);
        issue.setStudentYear(year);
        issue.setStudentBranch(branch);
        LocalDate today = LocalDate.now();
        issue.setIssuedAt(today);
        issue.setDueAt(today.plusDays(14));
        return issueRepository.save(issue);
    }

    @Transactional
    public Issue markReturn(Long issueId) {
        Issue issue = issueRepository.findById(issueId).orElseThrow();
        if (issue.getReturnedAt() != null) return issue;
        issue.setReturnedAt(LocalDate.now());
        Issue saved = issueRepository.save(issue);
        Item item = issue.getItem();
        item.setCopiesAvailable(item.getCopiesAvailable() + 1);
        itemRepository.save(item);
        return saved;
    }

    @Transactional
    public Issue reissue(Long issueId) {
        Issue issue = issueRepository.findById(issueId).orElseThrow();
        if (issue.getReturnedAt() != null) throw new IllegalStateException("Already returned");
        issue.setDueAt(issue.getDueAt().plusDays(14));
        issue.setReissueCount(issue.getReissueCount() + 1);
        return issueRepository.save(issue);
    }

    public int calculateFine(Long issueId) {
        Issue issue = issueRepository.findById(issueId).orElseThrow();
        LocalDate ref = issue.getReturnedAt() != null ? issue.getReturnedAt() : LocalDate.now();
        long days = ChronoUnit.DAYS.between(issue.getDueAt(), ref);
        int overdue = (int) Math.max(0, days);
        return overdue * 50;
    }
}
