package BackendApp.ControllerPack;

import BackendApp.DTOPack.TaskDTO;
import BackendApp.EntityPack.Task;
import BackendApp.EntityPack.TaskPriority;
import BackendApp.EntityPack.TaskStatus;
import BackendApp.ServicePack.TaskService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskService taskService;

    @Autowired
    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // =========================
    // TASK APIs
    // =========================

    @PostMapping
    public TaskDTO createTask(
            @RequestBody Task task
    ) {
        return taskService.createTask(task);
    }
    
    @GetMapping("/statuses")
    public TaskStatus[] getStatuses() {
        return TaskStatus.values();
    }

    @GetMapping("/priorities")
    public TaskPriority[] getPriorities() {
        return TaskPriority.values();
    }

    @GetMapping
    public List<TaskDTO> getAllTasks() {
        return taskService.getAllTasks();
    }

    @GetMapping("/{id}")
    public TaskDTO getTaskById(
            @PathVariable Long id
    ) {
        return taskService.getTaskById(id);
    }

    @GetMapping("/user/{userId}")
    public List<TaskDTO> getTasksByUser(
            @PathVariable Long userId
    ) {
        return taskService.getTasksByUser(userId);
    }

    @PutMapping("/{id}")
    public TaskDTO updateTask(
            @PathVariable Long id,
            @RequestBody Task task
    ) {
        return taskService.updateTask(id, task);
    }

    @DeleteMapping("/{id}")
    public String deleteTask(
            @PathVariable Long id
    ) {
        taskService.deleteTask(id);
        return "Task deleted successfully";
    }

}