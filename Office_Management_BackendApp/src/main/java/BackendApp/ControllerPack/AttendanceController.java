package BackendApp.ControllerPack;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import BackendApp.EntityPack.Attendance;
import BackendApp.ServicePack.AttendanceService;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin("http://localhost:5173")
public class AttendanceController {

    @Autowired
    private AttendanceService service;

    @PostMapping("/add")
    public Attendance mark(@RequestBody Attendance attendance) {
        return service.mark(attendance);
    }

    @GetMapping
    public List<Attendance> getAll() {
        return service.getAll();
    }
}