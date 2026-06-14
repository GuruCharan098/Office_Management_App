package BackendApp.ControllerPack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import BackendApp.EntityPack.TaskPoint;
import BackendApp.ServicePack.TaskPointService;

@RestController
@RequestMapping("/api/task-points")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskPointController {

    @Autowired
    private TaskPointService taskPointService;

    // =========================
    // ADD TASK POINT
    // =========================

    @PostMapping("/task/{taskId}")
    public TaskPoint addTaskPoint(
            @PathVariable Long taskId,
            @RequestBody TaskPoint taskPoint
    ) {

        return taskPointService.addTaskPoint(
                taskId,
                taskPoint
        );
    }

    // =========================
    // UPDATE TASK POINT
    // =========================

    @PutMapping("/{pointId}")
    public TaskPoint updateTaskPoint(
            @PathVariable Long pointId,
            @RequestBody TaskPoint taskPoint
    ) {

        return taskPointService.updateTaskPoint(
                pointId,
                taskPoint
        );
    }

    // =========================
    // DELETE TASK POINT
    // =========================

    @DeleteMapping("/{pointId}")
    public void deleteTaskPoint(
            @PathVariable Long pointId
    ) {

        taskPointService.deleteTaskPoint(
                pointId
        );
    }

    // =========================
    // GET TASK POINTS BY TASK
    // =========================

    @GetMapping("/task/{taskId}")
    public List<TaskPoint> getTaskPoints(
            @PathVariable Long taskId
    ) {

        return taskPointService.getTaskPoints(
                taskId
        );
    }

    // =========================
    // GET SINGLE TASK POINT
    // =========================

    @GetMapping("/{pointId}")
    public TaskPoint getTaskPointById(
            @PathVariable Long pointId
    ) {

        return taskPointService.getTaskPointById(
                pointId
        );
    }
}