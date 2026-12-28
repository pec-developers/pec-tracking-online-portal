-- ==============================================================================
-- PECTOP Supabase Initial Seed Data (Users)
-- ==============================================================================

-- Insert Default Portal Users (4 Roles: ADMIN, FACULTY, STUDENT, PARENT)
-- Password for all accounts is: password123
INSERT INTO "users" ("id", "name", "passwordHash", "role", "department", "createdAt", "updatedAt")
VALUES
    ('admin', 'System Administrator', '$2b$10$8Qtw1ptYKP0C6v/Ww0YYquKb3FQWUcQOl3JavqJtEW/cxKc1S8Ene', 'ADMIN', NULL, NOW(), NOW()),
    ('142210', 'Dr. Ramesh Kumar (Faculty)', '$2b$10$8Qtw1ptYKP0C6v/Ww0YYquKb3FQWUcQOl3JavqJtEW/cxKc1S8Ene', 'FACULTY', 'CSE', NOW(), NOW()),
    ('11142210CS04001', 'Aravind Swaminathan (Student)', '$2b$10$8Qtw1ptYKP0C6v/Ww0YYquKb3FQWUcQOl3JavqJtEW/cxKc1S8Ene', 'STUDENT', 'CSE', NOW(), NOW()),
    ('9003035733', 'Mr. Swaminathan (Parent)', '$2b$10$8Qtw1ptYKP0C6v/Ww0YYquKb3FQWUcQOl3JavqJtEW/cxKc1S8Ene', 'PARENT', 'CSE', NOW(), NOW())
ON CONFLICT ("id") DO NOTHING;
