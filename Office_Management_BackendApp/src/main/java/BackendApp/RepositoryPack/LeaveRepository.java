package BackendApp.RepositoryPack;

import BackendApp.EntityPack.LeaveRequest;
import BackendApp.EntityPack.LeaveStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface LeaveRepository
        extends JpaRepository<LeaveRequest, Long> {

    // ================= EMPLOYEE =================

    List<LeaveRequest> findByUserId(Long userId);

    List<LeaveRequest> findByUserIdAndStatus(
            Long userId,
            LeaveStatus status
    );

    List<LeaveRequest> findByUserIdOrderByStartDateDesc(
            Long userId
    );

    // ================= ADMIN =================

    List<LeaveRequest> findByStatus(
            LeaveStatus status
    );

    List<LeaveRequest> findByLeaveType(
            String leaveType
    );

    List<LeaveRequest> findAllByOrderByStartDateDesc();

    // ================= DASHBOARD =================

    long countByStatus(
            LeaveStatus status
    );

    long countByUserId(
            Long userId
    );

    // ================= DATE FILTERS =================

    List<LeaveRequest> findByStartDateBetween(
            LocalDate startDate,
            LocalDate endDate
    );

    List<LeaveRequest> findByEndDateBetween(
            LocalDate startDate,
            LocalDate endDate
    );

    // ================= REPORTING =================

    List<LeaveRequest> findByStatusOrderByStartDateDesc(
            LeaveStatus status
    );

    List<LeaveRequest> findByLeaveTypeOrderByStartDateDesc(
            String leaveType
    );
}