package BackendApp.ControllerPack;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import BackendApp.DTOPack.LoginRequest;
import BackendApp.DTOPack.LoginResponse;
import BackendApp.DTOPack.UserDTO;
import BackendApp.EntityPack.User;
import BackendApp.ServicePack.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService service;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public LoginResponse login(
            @RequestBody LoginRequest req) {

        return service.login(req);
    }

    @PostMapping("/signup")
    public String signup(
            @RequestBody UserDTO dto,
            @RequestHeader("Authorization")
            String authHeader) {

        return service.createUserByAdmin(
                dto,
                authHeader);
    }
}