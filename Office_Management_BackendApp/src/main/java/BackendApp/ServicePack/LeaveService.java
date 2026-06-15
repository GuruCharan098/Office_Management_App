package BackendApp.ServicePack;

import BackendApp.DTOPack.LeaveDTO;
import BackendApp.EntityPack.LeaveRequest;
import BackendApp.EntityPack.LeaveStatus;
import BackendApp.RepositoryPack.LeaveRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository repo;

    // ================= APPLY LEAVE =================

    public LeaveRequest applyLeave(LeaveRequest leave) {

        if (leave.getStartDate().isAfter(leave.getEndDate())) {
            throw new RuntimeException(
                    "Start Date cannot be after End Date");
        }

        leave.setStatus(LeaveStatus.PENDING);

        return repo.save(leave);
    }

    // ================= GET ALL =================

    public List<LeaveDTO> getAll() {

        return repo.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // ================= GET BY ID =================

    public LeaveDTO getById(Long id) {

        LeaveRequest leave = findLeaveById(id);

        return convertToDTO(leave);
    }

    // ================= UPDATE =================

    public LeaveRequest update(
            Long id,
            LeaveRequest leave) {

        LeaveRequest existing = findLeaveById(id);

        if (leave.getStartDate() != null &&
                leave.getEndDate() != null &&
                leave.getStartDate().isAfter(leave.getEndDate())) {

            throw new RuntimeException(
                    "Start Date cannot be after End Date");
        }

        existing.setLeaveType(
                leave.getLeaveType());

        existing.setReason(
                leave.getReason());

        existing.setStartDate(
                leave.getStartDate());

        existing.setEndDate(
                leave.getEndDate());

        if (leave.getStatus() != null) {
            existing.setStatus(
                    leave.getStatus());
        }

        return repo.save(existing);
    }

    // ================= APPROVE =================

    public LeaveRequest approveLeave(Long id) {

        LeaveRequest leave = findLeaveById(id);

        leave.setStatus(
                LeaveStatus.APPROVED);

        return repo.save(leave);
    }

    // ================= REJECT =================

    public LeaveRequest rejectLeave(Long id) {

        LeaveRequest leave = findLeaveById(id);

        leave.setStatus(
                LeaveStatus.REJECTED);

        return repo.save(leave);
    }

    // ================= DELETE =================

    public void delete(Long id) {

        LeaveRequest leave = findLeaveById(id);

        repo.delete(leave);
    }

    // ================= COMMON FIND METHOD =================

    private LeaveRequest findLeaveById(Long id) {

        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Leave not found with ID: " + id));
    }

    // ================= DTO MAPPER =================

    private LeaveDTO convertToDTO(
            LeaveRequest leave) {

        long totalDays = 0;

        if (leave.getStartDate() != null &&
                leave.getEndDate() != null) {

            totalDays =
                    ChronoUnit.DAYS.between(
                            leave.getStartDate(),
                            leave.getEndDate()) + 1;
        }

        return new LeaveDTO(
                leave.getId(),

                leave.getUser() != null
                        ? leave.getUser().getId()
                        : null,

                leave.getUser() != null
                        ? leave.getUser().getName()
                        : null,

                leave.getLeaveType(),

                leave.getStartDate(),

                leave.getEndDate(),

                totalDays,

                leave.getReason(),

                leave.getStatus() != null
                        ? leave.getStatus().name()
                        : null
        );
    }
}