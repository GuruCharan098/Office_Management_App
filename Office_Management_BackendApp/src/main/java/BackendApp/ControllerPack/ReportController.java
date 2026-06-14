package BackendApp.ControllerPack;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import BackendApp.RepositoryPack.AttendanceRepository;
import BackendApp.RepositoryPack.LeaveRepository;
import BackendApp.RepositoryPack.TaskRepository;
import BackendApp.RepositoryPack.UserRepository;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin("http://localhost:5173")
public class ReportController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private TaskRepository taskRepo;

    @Autowired
    private LeaveRepository leaveRepo;

    @Autowired
    private AttendanceRepository attendanceRepo;

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboardData() {

        Map<String, Object> map = new HashMap<>();

        map.put("totalUsers", userRepo.count());
        map.put("totalTasks", taskRepo.count());
        map.put("totalLeaves", leaveRepo.count());
        map.put("totalAttendance", attendanceRepo.count());

        return map;
    }
}