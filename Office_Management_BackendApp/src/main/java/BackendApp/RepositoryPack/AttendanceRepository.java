package BackendApp.RepositoryPack;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import BackendApp.EntityPack.Attendance;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByUserId(Long userId);

    List<Attendance> findByAttendanceDate(LocalDate attendanceDate);

    List<Attendance> findByUserIdAndAttendanceDate(
            Long userId,
            LocalDate attendanceDate
    );

    long countByAttendanceDate(LocalDate attendanceDate);

}