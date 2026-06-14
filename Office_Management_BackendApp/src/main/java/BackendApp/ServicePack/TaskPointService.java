package BackendApp.ServicePack;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import BackendApp.EntityPack.Task;
import BackendApp.EntityPack.TaskPoint;
import BackendApp.RepositoryPack.TaskPointRepository;
import BackendApp.RepositoryPack.TaskRepository;

@Service
public class TaskPointService {

    @Autowired
    private TaskPointRepository taskPointRepo;

    @Autowired
    private TaskRepository taskRepo;

    // =========================
    // ADD TASK POINT
    // =========================

    public TaskPoint addTaskPoint(
            Long taskId,
            TaskPoint taskPoint
    ) {

        Task task = taskRepo.findById(taskId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Task not found"));

        taskPoint.setTask(task);

        return taskPointRepo.save(taskPoint);
    }

    // =========================
    // UPDATE TASK POINT
    // =========================

    public TaskPoint updateTaskPoint(
            Long pointId,
            TaskPoint updatedPoint
    ) {

        TaskPoint existing =
                taskPointRepo.findById(pointId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Task Point not found"));

        existing.setPointTitle(
                updatedPoint.getPointTitle());

        existing.setCompleted(
                updatedPoint.getCompleted());

        existing.setRemark(
                updatedPoint.getRemark());

        return taskPointRepo.save(existing);
    }

    // =========================
    // DELETE TASK POINT
    // =========================

    public void deleteTaskPoint(
            Long pointId
    ) {

        if (!taskPointRepo.existsById(pointId)) {
            throw new RuntimeException(
                    "Task Point not found");
        }

        taskPointRepo.deleteById(pointId);
    }

    // =========================
    // GET ALL POINTS OF TASK
    // =========================

    public List<TaskPoint> getTaskPoints(
            Long taskId
    ) {

        return taskPointRepo.findByTaskId(taskId);
    }

    // =========================
    // GET SINGLE POINT
    // =========================

    public TaskPoint getTaskPointById(
            Long pointId
    ) {

        return taskPointRepo.findById(pointId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Task Point not found"));
    }
}