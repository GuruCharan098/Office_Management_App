package BackendApp.RepositoryPack;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import BackendApp.EntityPack.Attendance;
import BackendApp.EntityPack.AttendanceStatus;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository
extends JpaRepository<Attendance, Long> {

// ================= EMPLOYEE ATTENDANCE =================

List<Attendance> findByUserId(Long userId);

List<Attendance> findByUserIdOrderByAttendanceDateDesc(
        Long userId
);

Optional<Attendance> findByUserIdAndAttendanceDate(
        Long userId,
        LocalDate attendanceDate
);

// ================= DATE FILTERS =================

List<Attendance> findByAttendanceDate(
        LocalDate attendanceDate
);

List<Attendance> findByAttendanceDateBetween(
        LocalDate startDate,
        LocalDate endDate
);

// ================= STATUS FILTERS =================

List<Attendance> findByStatus(
        AttendanceStatus status
);

List<Attendance> findByUserIdAndStatus(
        Long userId,
        AttendanceStatus status
);

// ================= DASHBOARD COUNTS =================

long countByAttendanceDate(
        LocalDate attendanceDate
);

long countByStatus(
        AttendanceStatus status
);

long countByUserId(
        Long userId
);

long countByUserIdAndStatus(
        Long userId,
        AttendanceStatus status
);

// ================= REPORTS =================

List<Attendance> findAllByOrderByAttendanceDateDesc();


}
