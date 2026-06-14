package BackendApp;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class OfficeManagementBackendApp {

    public static void main(String[] args) {
        SpringApplication.run(OfficeManagementBackendApp.class, args);
        System.out.println("Office Management Backend Application Running Successfully...!");
    }
}