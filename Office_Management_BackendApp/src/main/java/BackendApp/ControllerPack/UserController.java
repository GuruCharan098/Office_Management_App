package BackendApp.ControllerPack;

import BackendApp.EntityPack.User;
import BackendApp.ServicePack.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("http://localhost:5173")
public class UserController {

    @Autowired
    private UserService service;

    // ================= CREATE USER =================
    @PostMapping
    public User createUser(@RequestBody User user) {
        return service.createUser(user);
    }

    // ================= GET ALL USERS =================
    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }

    // ================= GET USER BY ID =================
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return service.getUserById(id);
    }

    // ================= UPDATE USER =================
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        return service.updateUser(id, user);
    }

    // ================= DELETE USER =================
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        service.deleteUser(id);
    }

}