package BackendApp.ServicePack;

import BackendApp.DTOPack.TaskDTO;
import BackendApp.EntityPack.Task;
import BackendApp.RepositoryPack.TaskRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepo;

    public TaskDTO createTask(Task task) {

        Task saved = taskRepo.save(task);

        return convertToDTO(saved);
    }

    public List<TaskDTO> getAllTasks() {

        return taskRepo.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TaskDTO getTaskById(Long id) {

        Task task = taskRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Task not found"));

        return convertToDTO(task);
    }

    public List<TaskDTO> getTasksByUser(Long userId) {

        return taskRepo.findByAssignedUserId(userId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TaskDTO updateTask(Long id, Task updatedTask) {

        Task existing = taskRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Task not found"));

        existing.setTitle(updatedTask.getTitle());
        existing.setDescription(updatedTask.getDescription());
        existing.setStatus(updatedTask.getStatus());
        existing.setPriority(updatedTask.getPriority());
        existing.setStartDate(updatedTask.getStartDate());
        existing.setEndDate(updatedTask.getEndDate());
        existing.setAssignedUser(updatedTask.getAssignedUser());

        return convertToDTO(taskRepo.save(existing));
    }

    public void deleteTask(Long id) {

        taskRepo.deleteById(id);
    }

    private TaskDTO convertToDTO(Task task) {

        TaskDTO dto = new TaskDTO();

        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());

        if (task.getStatus() != null) {
            dto.setStatus(task.getStatus().name());
        }

        if (task.getPriority() != null) {
            dto.setPriority(task.getPriority().name());
        }

        dto.setStartDate(task.getStartDate());
        dto.setEndDate(task.getEndDate());
        dto.setCreateDate(task.getCreateDate());

        if (task.getAssignedUser() != null) {
            dto.setAssignedUserId(task.getAssignedUser().getId());
            dto.setAssignedUserName(task.getAssignedUser().getName());
        }

        if (task.getCreatedBy() != null) {
            dto.setCreatedById(task.getCreatedBy().getId());
            dto.setCreatedByName(task.getCreatedBy().getName());
        }

        return dto;
    }
}