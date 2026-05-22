const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  port: "3308",
  password: "1234",
  database: "TimeTable"
});

db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("Database connected");
});

app.get("/years", (req, res) => {
  db.query(
    "SELECT year_id, year_label FROM academic_years ORDER BY year_label DESC",
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

app.get("/semesters", (req, res) => {
  const { year_id, course_id, sem_type } = req.query;

  const sql = `
    SELECT sem_id, sem_no
    FROM semesters
    WHERE year_id = ? AND course_id = ? AND sem_type = ?
    ORDER BY sem_no
  `;

  db.query(sql, [year_id, course_id, sem_type], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/subjects", (req, res) => {
  const { sem_id } = req.query;

  const sql = `
    SELECT subject_id, subject_code, subject_name
    FROM subjects
    WHERE sem_id = ?
  `;

  db.query(sql, [sem_id], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/faculty", (req, res) => {
  const { subject_id } = req.query;

  const sql = `
    SELECT DISTINCT f.faculty_id, f.faculty_name
    FROM faculty f
    JOIN teaching_assignment ta
      ON f.faculty_id IN (ta.faculty_theory, ta.faculty_practical1, ta.faculty_practical2)
    WHERE ta.subject_id = ?
  `;

  db.query(sql, [subject_id], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/sections", (req, res) => {
  const { subject_id, faculty_id } = req.query;

  const sql = `
    SELECT DISTINCT s.section_id, s.section_name
    FROM sections s
    JOIN teaching_assignment ta ON s.section_id = ta.section_id
    WHERE ta.subject_id = ?
      AND (ta.faculty_theory = ? OR ta.faculty_practical1 = ? OR ta.faculty_practical2 = ?)
  `;

  db.query(
    sql,
    [subject_id, faculty_id, faculty_id, faculty_id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

app.get("/timeslots", (req, res) => {
  db.query(
    "SELECT slot_id, start_time, end_time FROM time_slots",
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

app.get("/days", (req, res) => {
  db.query("SELECT day_id, day_name FROM days", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.get("/timetable/get", (req, res) => {
  const { section_id, year_id, semester, sem_id } = req.query;
  const resolvedSemId = sem_id || semester;

  if (!section_id || !year_id || !resolvedSemId) {
    return res.status(400).json({ error: "Missing section_id, year_id, or sem_id" });
  }

  const sql = `
    SELECT tt.day_id, tt.slot_id, tt.subject_id, tt.faculty_id,
           s.subject_code, s.subject_name, f.faculty_name
    FROM timetable tt
    JOIN subjects s ON tt.subject_id = s.subject_id
    JOIN faculty f ON tt.faculty_id = f.faculty_id
    WHERE tt.section_id=? AND tt.year_id=? AND tt.sem_id=?
  `;

  db.query(sql, [section_id, year_id, resolvedSemId], (err, rows) => {
    if (err) {
      console.error("timetable/get failed:", err);
      return res.status(500).json({
        error: "DB query failed",
        code: err.code,
        message: err.sqlMessage || err.message
      });
    }
    res.json(rows);
  });
});

app.post("/timetable/save", (req, res) => {
  const data = req.body;

  if (!Array.isArray(data)) {
    return res.status(400).json({ message: "Invalid payload" });
  }
  if (data.length === 0) {
    return res.json({ message: "Nothing to save" });
  }

  const sql = `
    INSERT INTO timetable 
      (section_id, day_id, slot_id, subject_id, faculty_id, room, sem_id, year_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      subject_id = VALUES(subject_id),
      faculty_id = VALUES(faculty_id),
      room = VALUES(room),
      sem_id = VALUES(sem_id),
      year_id = VALUES(year_id)
  `;

  const tasks = data.map(e => {
    const resolvedSemId = e.sem_id ?? e.semester;
    return new Promise((resolve, reject) => {
      db.query(
        sql,
        [
          e.section_id,
          e.day_id,
          e.slot_id,
          e.subject_id,
          e.faculty_id,
          e.room || "",
          resolvedSemId,
          e.year_id
        ],
        err => {
          if (err) return reject(err);
          resolve();
        }
      );
    });
  });

  Promise.all(tasks)
    .then(() => res.json({ message: "Saved successfully" }))
    .catch(err => {
      console.error("timetable/save failed:", err);
      res.status(500).json({
        error: "DB insert failed",
        code: err.code,
        message: err.sqlMessage || err.message
      });
    });
});

app.listen(3000, () => {
  console.log("Server running 3000");
});
