package com.learning.Jpa.repository;

import com.learning.Jpa.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepostiory extends JpaRepository<Employee,Long> {
}
