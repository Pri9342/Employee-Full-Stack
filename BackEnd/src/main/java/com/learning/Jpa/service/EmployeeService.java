package com.learning.Jpa.service;

import com.learning.Jpa.dto.EmployeeDto;
import com.learning.Jpa.entity.Employee;
import com.learning.Jpa.exception.EmpException;
import com.learning.Jpa.mapper.EmpMapper;
import com.learning.Jpa.repository.EmployeeRepostiory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {
    @Autowired
    private EmployeeRepostiory employeeRepostiory;

    public EmployeeDto addEmployee(EmployeeDto employeeDto){
        Employee employee = EmpMapper.dtoToEmp(employeeDto);
        Employee createEmployee = employeeRepostiory.save(employee);
        return EmpMapper.empToDto(createEmployee);
    }


    public String sample() {
        return "hi";
    }

    public EmployeeDto getById(Long id) {
        Employee e = employeeRepostiory.findById(id).orElseThrow(()->new EmpException("User id is NOT FOUND"));
        return EmpMapper.empToDto(e);
    }

    public List<EmployeeDto> getAllEmp() {
        List<Employee> list = employeeRepostiory.findAll();
        return list.stream()
                .map((l)->(EmpMapper.empToDto(l)))
                .collect(Collectors.toList());
    }

    public EmployeeDto updateEmp(Long id, EmployeeDto employeeDto) {
        Employee employee = employeeRepostiory.findById(id).orElseThrow(()->new EmpException("Id is Not found"));

        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmail(employeeDto.getEmail());
        Employee upEmp = employeeRepostiory.save(employee);

        return  EmpMapper.empToDto(upEmp);
    }

    public void deleteById(Long id) {
        Employee employee = employeeRepostiory.findById(id).orElseThrow(()->new EmpException("Id is Not found"));
        employeeRepostiory.deleteById(id);

    }
}
