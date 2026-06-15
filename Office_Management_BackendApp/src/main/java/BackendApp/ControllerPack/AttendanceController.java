package BackendApp.ControllerPack;

import BackendApp.DTOPack.AttendanceDTO;
import BackendApp.EntityPack.Attendance;
import BackendApp.ServicePack.AttendanceService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    // ================= MARK ATTENDANCE =================

    @PostMapping
    public Attendance markAttendance(
            @RequestBody Attendance attendance) {

        return attendanceService.mark(attendance);
    }

    // ================= GET ALL =================

    @GetMapping
    public List<AttendanceDTO> getAllAttendance() {

        return attendanceService.getAll();
    }

    // ================= GET BY ID =================

    @GetMapping("/{id}")
    public AttendanceDTO getAttendanceById(
            @PathVariable Long id) {

        return attendanceService.getById(id);
    }

    // ================= GET BY USER =================

    @GetMapping("/user/{userId}")
    public List<AttendanceDTO> getAttendanceByUser(
            @PathVariable Long userId) {

        return attendanceService.getByUserId(userId);
    }

    // ================= DELETE =================

    @DeleteMapping("/{id}")
    public String deleteAttendance(
            @PathVariable Long id) {

        attendanceService.delete(id);

        return "Attendance deleted successfully";
    }
}