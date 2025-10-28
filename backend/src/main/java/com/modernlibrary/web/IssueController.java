package com.modernlibrary.web;

import com.modernlibrary.model.Issue;
import com.modernlibrary.service.IssueService;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/issues")
public class IssueController {
    private final IssueService issueService;

    public IssueController(IssueService issueService) {
        this.issueService = issueService;
    }

    public record IssueRequest(
            @NotNull Long itemId,
            @NotBlank String regNo,
            @NotBlank String name,
            String year,
            String branch
    ) {}

    @GetMapping("/active")
    public ResponseEntity<List<Issue>> active() {
        return ResponseEntity.ok(issueService.listActive());
    }

    @GetMapping("/returned")
    public ResponseEntity<List<Issue>> returned() {
        return ResponseEntity.ok(issueService.listReturned());
    }

    @PostMapping("/issue")
    public ResponseEntity<Issue> issue(@RequestBody IssueRequest req) {
        Issue issued = issueService.issue(req.itemId(), req.regNo(), req.name(), req.year(), req.branch());
        return ResponseEntity.ok(issued);
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<Issue> markReturn(@PathVariable Long id) {
        return ResponseEntity.ok(issueService.markReturn(id));
    }

    @PostMapping("/{id}/reissue")
    public ResponseEntity<Issue> reissue(@PathVariable Long id) {
        return ResponseEntity.ok(issueService.reissue(id));
    }

    @GetMapping("/{id}/fine")
    public ResponseEntity<Integer> fine(@PathVariable Long id) {
        return ResponseEntity.ok(issueService.calculateFine(id));
    }
}
