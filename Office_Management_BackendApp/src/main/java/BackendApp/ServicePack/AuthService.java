package BackendApp.ServicePack;

import BackendApp.ConfigPack.JwtUtil;
import BackendApp.DTOPack.LoginRequest;
import BackendApp.DTOPack.LoginResponse;
import BackendApp.DTOPack.UserDTO;
import BackendApp.EntityPack.Role;
import BackendApp.EntityPack.User;
import BackendApp.RepositoryPack.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder encoder;

    // =========================
    // REGISTER USER
    // =========================
    public User register(User user) {

        if (repo.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        user.setPassword(
                encoder.encode(user.getPassword())
        );

        if (user.getRole() == null) {
            user.setRole(Role.EMPLOYEE);
        }

        return repo.save(user);
    }

    // =========================
    // LOGIN (FIXED)
    // =========================
    public LoginResponse login(LoginRequest req) {

        User user = repo.findByEmail(req.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!encoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // ✅ FIXED: now includes ROLE
        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new LoginResponse(
                token,
                user.getId(),
                user.getName(),
                user.getRole().name()
        );
    }

    // =========================
    // ADMIN CREATE USER
    // =========================
    public String createUserByAdmin(
            UserDTO dto,
            String authHeader) {

        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Invalid Authorization Header");
        }

        String jwt = authHeader.substring(7);

        String email = jwtUtil.extractEmail(jwt);

        User admin = repo.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Admin not found"));

        if (admin.getRole() != Role.ADMIN) {
            throw new RuntimeException("Only ADMIN can create users");
        }

        if (repo.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User employee = new User();

        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());

        employee.setPassword(
                encoder.encode(dto.getPassword())
        );

        employee.setRole(
                dto.getRole() == null
                        ? Role.EMPLOYEE
                        : dto.getRole()
        );

        repo.save(employee);

        return "User Created Successfully";
    }
}