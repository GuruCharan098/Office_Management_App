package BackendApp.ServicePack;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import BackendApp.EntityPack.Attendance;
import BackendApp.RepositoryPack.AttendanceRepository;

import java.util.List;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository repo;

    public Attendance mark(Attendance attendance) {
        return repo.save(attendance);
    }

    public List<Attendance> getAll() {
        return repo.findAll();
    }
}