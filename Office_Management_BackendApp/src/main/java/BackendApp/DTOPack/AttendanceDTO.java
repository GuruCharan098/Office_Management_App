package BackendApp.DTOPack;

import java.time.LocalDate;

public class AttendanceDTO {

    private Long id;

    private Long userId;

    private String employeeName;

    private LocalDate attendanceDate;

    private String status;

    public AttendanceDTO() {
    }

    public AttendanceDTO(Long id,
                         Long userId,
                         String employeeName,
                         LocalDate attendanceDate,
                         String status) {

        this.id = id;
        this.userId = userId;
        this.employeeName = employeeName;
        this.attendanceDate = attendanceDate;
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

    public LocalDate getAttendanceDate() {
        return attendanceDate;
    }

    public void setAttendanceDate(LocalDate attendanceDate) {
        this.attendanceDate = attendanceDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}