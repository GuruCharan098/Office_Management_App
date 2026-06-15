package BackendApp.ServicePack;

import BackendApp.DTOPack.AttendanceDTO;
import BackendApp.EntityPack.Attendance;
import BackendApp.EntityPack.AttendanceStatus;
import BackendApp.RepositoryPack.AttendanceRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

@Autowired
private AttendanceRepository repo;

// ================= MARK ATTENDANCE =================

public Attendance mark(Attendance attendance) {

    if (attendance.getStatus() == null) {
        attendance.setStatus(
                AttendanceStatus.PRESENT);
    }

    return repo.save(attendance);
}

// ================= GET ALL =================

public List<AttendanceDTO> getAll() {

    return repo.findAllByOrderByAttendanceDateDesc()
            .stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
}

// ================= GET BY ID =================

public AttendanceDTO getById(Long id) {

    Attendance attendance = repo.findById(id)
            .orElseThrow(() ->
                    new RuntimeException(
                            "Attendance not found with ID: " + id));

    return convertToDTO(attendance);
}

// ================= GET BY USER =================

public List<AttendanceDTO> getByUserId(Long userId) {

    return repo.findByUserIdOrderByAttendanceDateDesc(userId)
            .stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
}

// ================= DELETE =================

public void delete(Long id) {

    Attendance attendance = repo.findById(id)
            .orElseThrow(() ->
                    new RuntimeException(
                            "Attendance not found with ID: " + id));

    repo.delete(attendance);
}

// ================= DTO MAPPER =================

private AttendanceDTO convertToDTO(
        Attendance attendance) {

    Double workingHours = attendance.getWorkingHours();

    if (workingHours == null
            && attendance.getCheckInTime() != null
            && attendance.getCheckOutTime() != null) {

        long minutes =
                Duration.between(
                        attendance.getCheckInTime(),
                        attendance.getCheckOutTime())
                        .toMinutes();

        workingHours = minutes / 60.0;
    }

    return new AttendanceDTO(
            attendance.getId(),
            attendance.getUser().getId(),
            attendance.getUser().getName(),
            attendance.getAttendanceDate(),
            attendance.getCheckInTime(),
            attendance.getCheckOutTime(),
            workingHours,
            attendance.getStatus().name(),
            attendance.getRemarks()
    );
}

}
