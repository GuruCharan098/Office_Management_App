package BackendApp.RepositoryPack;

import BackendApp.EntityPack.TaskPoint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskPointRepository extends JpaRepository<TaskPoint, Long> {

    List<TaskPoint> findByTaskId(Long taskId);

}