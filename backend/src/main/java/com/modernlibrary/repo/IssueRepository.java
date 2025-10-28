package com.modernlibrary.repo;

import com.modernlibrary.model.Issue;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IssueRepository extends JpaRepository<Issue, Long> {
    List<Issue> findByReturnedAtIsNull();
    List<Issue> findByReturnedAtIsNotNull();
}
