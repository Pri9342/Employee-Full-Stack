package com.learning.Jpa.mapper;

import com.learning.Jpa.dto.EmployeeDto;
import com.learning.Jpa.entity.Employee;

public class EmpMapper {

    public  static Employee dtoToEmp(EmployeeDto employeeDto){
        return new Employee(
                employeeDto.getId(),
                employeeDto.getFirstName(),
                employeeDto.getLastName(),
                employeeDto.getEmail()
        );
    }

    public  static EmployeeDto empToDto(Employee employee){
        return  new EmployeeDto(
                employee.getId(), employee.getFirstName(), employee.getLastName(),
                employee.getEmail()
        );
    }
}
