package BackendApp.DTOPack;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AttendanceDTO {

private Long id;

private Long userId;

private String employeeName;

private LocalDate attendanceDate;

private LocalDateTime checkInTime;

private LocalDateTime checkOutTime;

private Double workingHours;

private String status;

private String remarks;

public AttendanceDTO() {
}

public AttendanceDTO(
        Long id,
        Long userId,
        String employeeName,
        LocalDate attendanceDate,
        LocalDateTime checkInTime,
        LocalDateTime checkOutTime,
        Double workingHours,
        String status,
        String remarks) {

    this.id = id;
    this.userId = userId;
    this.employeeName = employeeName;
    this.attendanceDate = attendanceDate;
    this.checkInTime = checkInTime;
    this.checkOutTime = checkOutTime;
    this.workingHours = workingHours;
    this.status = status;
    this.remarks = remarks;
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

public LocalDateTime getCheckInTime() {
    return checkInTime;
}

public void setCheckInTime(LocalDateTime checkInTime) {
    this.checkInTime = checkInTime;
}

public LocalDateTime getCheckOutTime() {
    return checkOutTime;
}

public void setCheckOutTime(LocalDateTime checkOutTime) {
    this.checkOutTime = checkOutTime;
}

public Double getWorkingHours() {
    return workingHours;
}

public void setWorkingHours(Double workingHours) {
    this.workingHours = workingHours;
}

public String getStatus() {
    return status;
}

public void setStatus(String status) {
    this.status = status;
}

public String getRemarks() {
    return remarks;
}

public void setRemarks(String remarks) {
    this.remarks = remarks;
}

}