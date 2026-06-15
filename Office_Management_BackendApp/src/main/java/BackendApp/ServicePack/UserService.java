package BackendApp.ServicePack;

import BackendApp.EntityPack.User;
import BackendApp.RepositoryPack.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder;
    

    public User createUser(User user) {

        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        return repo.save(user);
    }

    public List<User> getAllUsers() {
        return repo.findAll();
    }

    public User getUserById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public User updateUser(Long id, User user) {

        User existing = repo.findById(id).orElse(null);

        if (existing != null) {

            existing.setName(user.getName());
            existing.setEmail(user.getEmail());
            existing.setContactNumber(user.getContactNumber());
            existing.setDesignation(user.getDesignation());
            existing.setJoiningDate(user.getJoiningDate());
            existing.setActive(user.getActive());
            existing.setRole(user.getRole());

            if(user.getProfileImage() != null ) {
            	existing.setProfileImage(user.getProfileImage());
            }
          	
            if (user.getPassword() != null &&
                !user.getPassword().isBlank()) {

                existing.setPassword(
                        passwordEncoder.encode(user.getPassword())
                );
            }

            return repo.save(existing);
        }

        return null;
    }

    public void deleteUser(Long id) {
        repo.deleteById(id);
    }
}