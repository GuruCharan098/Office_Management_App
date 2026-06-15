package BackendApp.ConfigPack;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http
    ) throws Exception {

        http
            .cors(cors -> {})
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // =========================
                // PUBLIC APIs
                // =========================

                .requestMatchers(
                    "/api/auth/**",
                    "/error"
                ).permitAll()

                // 🔥 FIX: PROFILE IMAGES / UPLOADS PUBLIC ACCESS
                .requestMatchers(
                    "/uploads/**"
                ).permitAll()

                // Swagger (optional)
                .requestMatchers(
                    "/swagger-ui/**",
                    "/v3/api-docs/**"
                ).permitAll()

                // =========================
                // ADMIN APIs
                // =========================

                .requestMatchers(
                    "/api/admin/**"
                ).hasRole("ADMIN")

                // =========================
                // USERS
                // =========================

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/users/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/users/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/users/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/users/**"
                ).hasRole("ADMIN")

                // =========================
                // TASKS
                // =========================

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/tasks/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/tasks/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/tasks/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/tasks/**"
                ).hasRole("ADMIN")

                // =========================
                // TASK POINTS
                // =========================

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/task-points/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/task-points/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/task-points/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/task-points/**"
                ).hasRole("ADMIN")

                // =========================
                // ATTENDANCE
                // =========================

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/attendance/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/attendance/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/attendance/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/attendance/**"
                ).hasRole("ADMIN")

                // =========================
                // LEAVES
                // =========================

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/leaves/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/leaves/**"
                ).hasAnyRole(
                    "ADMIN",
                    "EMPLOYEE"
                )

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/leaves/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/leaves/**"
                ).hasRole("ADMIN")

                // =========================
                // EVERYTHING ELSE
                // =========================

                .anyRequest()
                .authenticated()
            )

            .addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}