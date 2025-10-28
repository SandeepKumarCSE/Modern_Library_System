package com.modernlibrary.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Entity
@Table(name = "issues")
public class Issue {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.EAGER)
    @JoinColumn(name = "item_id", nullable = false)
    private Item item;

    @NotBlank
    @Column(nullable = false, length = 32)
    private String studentRegNo;

    @NotBlank
    @Column(nullable = false)
    private String studentName;

    @Column(length = 8)
    private String studentYear; // FE, SE, TE, BE

    @Column(length = 8)
    private String studentBranch; // COMP, MECH, IT, ARE, ENTC

    @NotNull
    @Column(nullable = false)
    private LocalDate issuedAt;

    @NotNull
    @Column(nullable = false)
    private LocalDate dueAt; // 14 days by default

    private LocalDate returnedAt;

    @Column(nullable = false)
    private Integer reissueCount = 0;

    // getters/setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Item getItem() { return item; }
    public void setItem(Item item) { this.item = item; }
    public String getStudentRegNo() { return studentRegNo; }
    public void setStudentRegNo(String studentRegNo) { this.studentRegNo = studentRegNo; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getStudentYear() { return studentYear; }
    public void setStudentYear(String studentYear) { this.studentYear = studentYear; }
    public String getStudentBranch() { return studentBranch; }
    public void setStudentBranch(String studentBranch) { this.studentBranch = studentBranch; }
    public LocalDate getIssuedAt() { return issuedAt; }
    public void setIssuedAt(LocalDate issuedAt) { this.issuedAt = issuedAt; }
    public LocalDate getDueAt() { return dueAt; }
    public void setDueAt(LocalDate dueAt) { this.dueAt = dueAt; }
    public LocalDate getReturnedAt() { return returnedAt; }
    public void setReturnedAt(LocalDate returnedAt) { this.returnedAt = returnedAt; }
    public Integer getReissueCount() { return reissueCount; }
    public void setReissueCount(Integer reissueCount) { this.reissueCount = reissueCount; }
}
