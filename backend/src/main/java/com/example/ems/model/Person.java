package com.example.ems.model;

import jakarta.persistence.*;

/**
 * OOP: ABSTRACTION + INHERITANCE.
 * Base class for any person in the system. Not an entity itself;
 * its fields are inherited into child tables (@MappedSuperclass).
 */
@MappedSuperclass
public abstract class Person {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    /** Each subclass defines its own role (polymorphism). */
    public abstract String getRole();

    // ENCAPSULATION: private fields + getters/setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
