package BackendApp.EntityPack;

import jakarta.persistence.*;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance")
public class Attendance {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;

@Column(nullable = false)
private LocalDate attendanceDate;

private LocalDateTime checkInTime;

private LocalDateTime checkOutTime;

@Enumerated(EnumType.STRING)
@Column(nullable = false)
private AttendanceStatus status;

private Double workingHours;

@Column(length = 500)
private String remarks;

private LocalDateTime createdAt;

private LocalDateTime updatedAt;

@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "user_id", nullable = false)
private User user;

public Attendance() {
}

@PrePersist
public void prePersist() {
    createdAt = LocalDateTime.now();
    updatedAt = LocalDateTime.now();
}

@PreUpdate
public void preUpdate() {
    updatedAt = LocalDateTime.now();

    if (checkInTime != null && checkOutTime != null) {
        workingHours =
                Duration.between(
                        checkInTime,
                        checkOutTime)
                        .toMinutes() / 60.0;
    }
}

// ================= GETTERS & SETTERS =================

public Long getId() {
    return id;
}

public void setId(Long id) {
    this.id = id;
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

public AttendanceStatus getStatus() {
    return status;
}

public void setStatus(AttendanceStatus status) {
    this.status = status;
}

public Double getWorkingHours() {
    return workingHours;
}

public void setWorkingHours(Double workingHours) {
    this.workingHours = workingHours;
}

public String getRemarks() {
    return remarks;
}

public void setRemarks(String remarks) {
    this.remarks = remarks;
}

public LocalDateTime getCreatedAt() {
    return createdAt;
}

public LocalDateTime getUpdatedAt() {
    return updatedAt;
}

public User getUser() {
    return user;
}

public void setUser(User user) {
    this.user = user;
}


}
