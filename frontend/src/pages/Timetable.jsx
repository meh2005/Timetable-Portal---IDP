import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function getErrorText(err, fallback = "Request failed") {
  const data = err?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message && data?.reason) return `${data.message} (${data.reason})`;
  if (data?.message) return data.message;
  if (data?.error) return data.error;
  return err?.message || fallback;
}

export default function Timetable() {
  const location = useLocation();
  const navigate = useNavigate();
  const { year_id, sem_id, section, subject, teacher } = location.state || {};

  const [subjects, setSubjects] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [sections, setSections] = useState([]);
  const [days, setDays] = useState([]);
  const [slots, setSlots] = useState([]);

  const [subjectId, setSubjectId] = useState(subject || "");
  const [facultyId, setFacultyId] = useState(teacher || "");
  const [sectionId, setSectionId] = useState(section || "");

  const [grid, setGrid] = useState({});

  useEffect(() => {
    if (!sem_id) return;

    axios.get(`http://localhost:3000/subjects?sem_id=${sem_id}`)
      .then(r => setSubjects(r.data))
      .catch(err => console.error("subjects error:", err.response?.data || err));

    axios.get("http://localhost:3000/days")
      .then(r => setDays(r.data))
      .catch(err => console.error("days error:", err.response?.data || err));

    axios.get("http://localhost:3000/timeslots")
      .then(r => setSlots(r.data))
      .catch(err => console.error("timeslots error:", err.response?.data || err));
  }, [sem_id]);

  useEffect(() => {
    if (!sem_id || !year_id || !sectionId) return;

    axios.get(`http://localhost:3000/timetable/get?section_id=${sectionId}&year_id=${year_id}&sem_id=${sem_id}`)
      .then(r => {
        const initial = {};
        r.data.forEach(e => {
          const key = `${e.day_id}_${e.slot_id}`;
          initial[key] = {
            subject_id: e.subject_id,
            faculty_id: e.faculty_id,
            subject_code: e.subject_code,
            subject_name: e.subject_name
          };
        });
        setGrid(initial);
      })
      .catch(err => console.error("timetable/get error:", err.response?.data || err));
  }, [sem_id, year_id, sectionId]);

  useEffect(() => {
    if (subjectId) {
      axios.get(`http://localhost:3000/faculty?subject_id=${subjectId}`)
        .then(r => setFaculty(r.data))
        .catch(err => console.error("faculty error:", err.response?.data || err));
    } else {
      setFaculty([]);
      setFacultyId("");
      setSections([]);
      setSectionId(section || "");
    }
  }, [subjectId, section]);

  useEffect(() => {
    if (subjectId && facultyId) {
      axios.get(`http://localhost:3000/sections?subject_id=${subjectId}&faculty_id=${facultyId}`)
        .then(r => setSections(r.data))
        .catch(err => console.error("sections error:", err.response?.data || err));
    } else {
      setSections([]);
      if (!section) setSectionId("");
    }
  }, [subjectId, facultyId, section]);

  const toggle = (day_id, slot_id) => {
    if (!subjectId || !facultyId || !sectionId) return;

    const subject = subjects.find(s => s.subject_id == subjectId);
    if (!subject) return;

    const key = `${day_id}_${slot_id}`;

    setGrid(prev => ({
      ...prev,
      [key]: {
        subject_id: subjectId,
        faculty_id: facultyId,
        section_id: sectionId,
        subject_code: subject.subject_code,
        subject_name: subject.subject_name
      }
    }));
  };

  const save = () => {
    const payload = Object.entries(grid)
      .filter(([, v]) => v?.subject_id && v?.faculty_id)
      .map(([k, v]) => {
        const [day_id, slot_id] = k.split("_").map(Number);
        return {
          section_id: Number(sectionId),
          day_id,
          slot_id,
          subject_id: Number(v.subject_id),
          faculty_id: Number(v.faculty_id),
          room: "",
          sem_id: Number(sem_id),
          year_id: Number(year_id)
        };
      });

    axios.post("http://localhost:3000/timetable/save", payload)
      .then(() => {
        alert("Saved successfully");
        navigate("/main");
      })
      .catch(err => {
        const errorText = getErrorText(err, "Save failed");
        console.error("timetable/save error:", {
          status: err?.response?.status,
          data: err?.response?.data,
          message: err?.message
        });
        alert(`Save failed: ${errorText}`);
      });
  };

  return (
    <div>
      <h3>Create Timetable</h3>

      <select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
        <option value="">Subject</option>
        {subjects.map(s => (
          <option key={s.subject_id} value={s.subject_id}>
            {s.subject_code} - {s.subject_name}
          </option>
        ))}
      </select>

      <select value={facultyId} onChange={e => setFacultyId(e.target.value)}>
        <option value="">Faculty</option>
        {faculty.map(f => (
          <option key={f.faculty_id} value={f.faculty_id}>
            {f.faculty_name}
          </option>
        ))}
      </select>

      <select value={sectionId} onChange={e => setSectionId(e.target.value)}>
        <option value="">Section</option>
        {sections.map(s => (
          <option key={s.section_id} value={s.section_id}>
            {s.section_name}
          </option>
        ))}
      </select>

      <table border="1">
        <thead>
          <tr>
            <th>Day / Time</th>
            {slots.map(s => (
              <th key={s.slot_id}>{s.start_time}-{s.end_time}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {days.map(d => (
            <tr key={d.day_id}>
              <td>{d.day_name}</td>
              {slots.map(s => {
                const key = `${d.day_id}_${s.slot_id}`;
                return (
                  <td
                    key={s.slot_id}
                    onClick={() => toggle(d.day_id, s.slot_id)}
                    style={{
                      cursor: "pointer",
                      background: grid[key] ? "#dbeafe" : "white",
                      minWidth: "120px",
                      textAlign: "center"
                    }}
                  >
                    {grid[key]?.subject_code ? `${grid[key].subject_code} - ${grid[key].subject_name}` : ""}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={save} style={{ marginTop: "10px" }}>
        Save
      </button>
    </div>
  );
}
