package com.example.demo.Controller;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.StudentEntity;
import com.example.demo.Service.StudentService;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;

@CrossOrigin (origins = "*")
@RestController 
public class StudentController {
    
    public final StudentService service;

    public StudentController(StudentService service){
        this.service = service;
    }

    @GetMapping
    public String name() {
        return "Hello Bhanaa !";
    }
    
    @PostMapping
    public StudentEntity addStudent(@RequestBody StudentEntity student) {
        return service.addStudent(student);
    }

    @GetMapping("/getstud")
    public List<StudentEntity> getAllStud(){
        return service.getAllStud();
    }
    
    @GetMapping("/getid/{id}")
    public StudentEntity getstudById(@PathVariable int id) {
        return service.getStudById(id);
    }
    
    @DeleteMapping ("/delete/{id}")
    public String deletestud(@PathVariable int id){
        try{
            service.delstudbyid(id);
            return "Deleted Successfully !";
        }
        catch(Exception e){
            return "Error !";
        }
    }

    @PutMapping("update/{id}")
    public StudentEntity updStud(@PathVariable int id, @RequestBody StudentEntity student){
        return service.updateStud(id, student);
    }
    
}
