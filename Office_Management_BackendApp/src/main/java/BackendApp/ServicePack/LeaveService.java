package BackendApp.ServicePack;

import BackendApp.EntityPack.LeaveRequest;
import BackendApp.EntityPack.LeaveStatus;
import BackendApp.RepositoryPack.LeaveRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository repo;

    // Apply Leave
    public LeaveRequest applyLeave(LeaveRequest leave) {
    	leave.setStartDate(leave.getStartDate());
    	leave.setEndDate(leave.getEndDate());
    	leave.setStatus(LeaveStatus.PENDING);
        return repo.save(leave);
    }

    // Get All Leaves
    public List<LeaveRequest> getAll() {
        return repo.findAll();
    }

    // Get Leave By Id
    public LeaveRequest getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Leave not found with ID: " + id));
    }

    // Update Leave
    public LeaveRequest update(Long id, LeaveRequest leave) {

        LeaveRequest existing = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Leave not found with ID: " + id));

        existing.setReason(leave.getReason());
        existing.setStartDate(leave.getStartDate());
        existing.setEndDate(leave.getEndDate());

        if (leave.getStatus() != null) {
            existing.setStatus(leave.getStatus());
        }

        return repo.save(existing);
    }

    // Approve Leave
    public LeaveRequest approveLeave(Long id) {

        LeaveRequest leave = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Leave not found with ID: " + id));

        leave.setStatus(LeaveStatus.APPROVED);

        return repo.save(leave);
    }

    // Reject Leave
    public LeaveRequest rejectLeave(Long id) {

        LeaveRequest leave = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Leave not found with ID: " + id));

        leave.setStatus(LeaveStatus.REJECTED);

        return repo.save(leave);
    }

    // Delete Leave
    public void delete(Long id) {

        LeaveRequest leave = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Leave not found with ID: " + id));

        repo.delete(leave);
    }
}