package BackendApp.ControllerPack;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import BackendApp.EntityPack.LeaveRequest;
import BackendApp.ServicePack.LeaveService;

import java.util.List;

@RestController
@RequestMapping("/api/leave")
@CrossOrigin("http://localhost:5173")
public class LeaveController {

    @Autowired
    private LeaveService service;

    @PostMapping
    public LeaveRequest apply(@RequestBody LeaveRequest leave) {
        return service.applyLeave(leave);
    }

    @GetMapping
    public List<LeaveRequest> getAll() {
        return service.getAll();
    }

    @PutMapping("/{id}")
    public LeaveRequest update(@PathVariable Long id, @RequestBody LeaveRequest leave) {
        return service.update(id, leave);
    }
}