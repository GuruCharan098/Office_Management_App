package BackendApp.RepositoryPack;

import BackendApp.EntityPack.Task;
import BackendApp.EntityPack.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByAssignedUserId(Long userId);

    List<Task> findByCreatedById(Long userId);

    List<Task> findByStatus(TaskStatus status);

}