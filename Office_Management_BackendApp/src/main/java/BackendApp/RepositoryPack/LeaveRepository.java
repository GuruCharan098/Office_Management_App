package BackendApp.RepositoryPack;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import BackendApp.EntityPack.LeaveRequest;
import BackendApp.EntityPack.LeaveStatus;

import java.util.List;

@Repository
public interface LeaveRepository
        extends JpaRepository<LeaveRequest, Long> {

    List<LeaveRequest> findByUserId(Long userId);

    List<LeaveRequest> findByStatus(LeaveStatus status);

    List<LeaveRequest> findByUserIdAndStatus(
            Long userId,
            LeaveStatus status
    );

    long countByStatus(LeaveStatus status);

}