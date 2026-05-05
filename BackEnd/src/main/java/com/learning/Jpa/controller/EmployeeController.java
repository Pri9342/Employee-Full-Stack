package com.learning.Jpa.controller;


import com.learning.Jpa.dto.EmployeeDto;
import com.learning.Jpa.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class EmployeeController {

    @Autowired
    EmployeeService employeeService;

    @GetMapping("{id}")
    public ResponseEntity<EmployeeDto> getById(@PathVariable Long id){
        EmployeeDto e =  employeeService.getById(id);
        return new ResponseEntity<>(e,HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<EmployeeDto>> getAllEmp(){
        List<EmployeeDto> e =  employeeService.getAllEmp();
        return new ResponseEntity<>(e,HttpStatus.OK);
    }


    @PostMapping
    public ResponseEntity<EmployeeDto> createEmployee(@RequestBody EmployeeDto employeeDto){
        EmployeeDto dto =  employeeService.addEmployee((employeeDto));
        return  new ResponseEntity<>(dto, HttpStatus.CREATED);

    }


    @PutMapping("{id}")
    public ResponseEntity<EmployeeDto> updateEmp(@PathVariable Long id,@RequestBody EmployeeDto employeeDto){
        EmployeeDto e = employeeService.updateEmp(id,employeeDto);
        return new ResponseEntity<>(e,HttpStatus.OK);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteById(@PathVariable Long id){
        employeeService.deleteById(id);
        return ResponseEntity.ok("Deleted");
    }

}
