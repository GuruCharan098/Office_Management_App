package BackendApp.DTOPack;

import java.time.LocalDate;

public class LeaveDTO {

    private Long id;

    private Long userId;

    private String employeeName;

    private String reason;

    private LocalDate startDate;

    private LocalDate endDate;

    private String status;

    public LeaveDTO() {
    }

    public LeaveDTO(Long id,
                    Long userId,
                    String employeeName,
                    String reason,
                    LocalDate startDate,
                    LocalDate endDate,
                    String status) {

        this.id = id;
        this.userId = userId;
        this.employeeName = employeeName;
        this.reason = reason;
        this.startDate = startDate;
        this.endDate = endDate;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}