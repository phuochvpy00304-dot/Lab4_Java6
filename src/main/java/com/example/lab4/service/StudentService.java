package com.example.lab4.service;

import com.example.lab4.model.Student;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class StudentService {
    private Map<String, Student> students = new HashMap<>();

    public StudentService() {
        // Khởi tạo dữ liệu mẫu
        students.put("SV01", new Student("SV01", "Sinh viên 500", 10.0, false));
        students.put("SV02", new Student("SV02", "Sinh viên 02", 7.5, false));
        students.put("SV03", new Student("SV03", "Sinh viên 03", 5.5, true));
    }

    public Map<String, Student> findAll() {
        return students;
    }

    public Student findById(String id) {
        return students.get(id);
    }

    public String create(Student student) {
        String key = UUID.randomUUID().toString();
        students.put(key, student);
        return key;
    }

    public Student update(String id, Student student) {
        students.put(id, student);
        return student;
    }

    public void delete(String id) {
        students.remove(id);
    }
}
