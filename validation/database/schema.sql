PRAGMA foreign_keys = ON;
CREATE TABLE guardians (id TEXT PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE);
CREATE TABLE students (id TEXT PRIMARY KEY, guardian_id TEXT NOT NULL REFERENCES guardians(id), full_name TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('active','paused','completed')));
CREATE TABLE teachers (id TEXT PRIMARY KEY, full_name TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('active','inactive')));
CREATE TABLE courses (id TEXT PRIMARY KEY, title TEXT NOT NULL, level TEXT NOT NULL, is_public INTEGER NOT NULL DEFAULT 0);
CREATE TABLE enrollments (id TEXT PRIMARY KEY, student_id TEXT NOT NULL REFERENCES students(id), course_id TEXT NOT NULL REFERENCES courses(id), teacher_id TEXT REFERENCES teachers(id), status TEXT NOT NULL CHECK (status IN ('pending_review','active','completed','cancelled')), UNIQUE(student_id, course_id));
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
