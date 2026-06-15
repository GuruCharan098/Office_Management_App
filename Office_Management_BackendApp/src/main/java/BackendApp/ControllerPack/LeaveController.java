package BackendApp.ControllerPack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import BackendApp.DTOPack.LeaveDTO;
import BackendApp.EntityPack.LeaveRequest;
import BackendApp.ServicePack.LeaveService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:5173")
public class LeaveController {

    @Autowired
    private LeaveService service;

    // ================= APPLY LEAVE =================

    @PostMapping
    public LeaveRequest applyLeave(
            @RequestBody LeaveRequest leave) {

        return service.applyLeave(leave);
    }

    // ================= GET ALL LEAVES =================

    @GetMapping
    public List<LeaveDTO> getAllLeaves() {

        return service.getAll();
    }

    // ================= GET LEAVE BY ID =================

    @GetMapping("/{id}")
    public LeaveDTO getLeaveById(
            @PathVariable Long id) {

        return service.getById(id);
    }

    // ================= UPDATE LEAVE =================

    @PutMapping("/{id}")
    public LeaveRequest updateLeave(
            @PathVariable Long id,
            @RequestBody LeaveRequest leave) {

        return service.update(id, leave);
    }

    // ================= APPROVE LEAVE =================

    @PutMapping("/{id}/approve")
    public LeaveRequest approveLeave(
            @PathVariable Long id) {

        return service.approveLeave(id);
    }

    // ================= REJECT LEAVE =================

    @PutMapping("/{id}/reject")
    public LeaveRequest rejectLeave(
            @PathVariable Long id) {

        return service.rejectLeave(id);
    }

    // ================= DELETE LEAVE =================

    @DeleteMapping("/{id}")
    public void deleteLeave(
            @PathVariable Long id) {

        service.delete(id);
    }
}