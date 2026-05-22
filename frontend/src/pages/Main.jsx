import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SummaryRow({ label, value }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 0",
      borderBottom: "1px solid #e5e7eb",
      fontSize: "14px"
    }}>
      <span style={{ color: "#64748b" }}>{label}</span>
      <span style={{ fontWeight: "600" }}>{value || "-"}</span>
    </div>
  );
}

function Main() {
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");

  const [selectedSemType, setSelectedSemType] = useState("ODD");
  const oddSems = [1, 3, 5, 7];
  const evenSems = [2, 4, 6, 8];
  const [selectedSemNo, setSelectedSemNo] = useState("");

  const [semesters, setSemesters] = useState([]);
  const [selectedSemId, setSelectedSemId] = useState("");

  const courses = [
    { id: 1, name: "B. Tech" },
    { id: 2, name: "M. Tech" },
    { id: 3, name: "B. Sc" },
    { id: 4, name: "M. Tech Integrated" }
  ];
  const [selectedCourse, setSelectedCourse] = useState("");

  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");

  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState("");

  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState("");

  const navigate = useNavigate();

  // load years
  useEffect(() => {
    fetch("http://localhost:3000/years")
      .then(res => res.json())
      .then(data => {
        setYears(data);
        if (data.length > 0) setSelectedYear(data[0].year_id);
      })
      .catch(console.error);
  }, []);

  // load semesters from backend
  useEffect(() => {
    if (selectedYear && selectedCourse && selectedSemType) {
      fetch(`http://localhost:3000/semesters?year_id=${selectedYear}&course_id=${selectedCourse}&sem_type=${selectedSemType}`)
        .then(res => res.json())
        .then(data => setSemesters(data))
        .catch(console.error);
    }
  }, [selectedYear, selectedCourse, selectedSemType]);

  // when semester number clicked, find its sem_id
  useEffect(() => {
    if (selectedSemNo && semesters.length > 0) {
      const found = semesters.find(s => s.sem_no === selectedSemNo);
      if (found) setSelectedSemId(found.sem_id);
      else setSelectedSemId("");
    }
  }, [selectedSemNo, semesters]);

  // load subjects by sem_id
  useEffect(() => {
    if (selectedSemId) {
      fetch(`http://localhost:3000/subjects?sem_id=${selectedSemId}`)
        .then(res => res.json())
        .then(data => {
          setSubjects(data.map(s => ({
            id: s.subject_id,
            name: s.subject_name
          })));
          setSelectedSubject("");
          setTeachers([]);
          setSections([]);
        })
        .catch(console.error);
    }
  }, [selectedSemId]);

  // load faculty by subject
  useEffect(() => {
    if (selectedSubject) {
      fetch(`http://localhost:3000/faculty?subject_id=${selectedSubject}`)
        .then(res => res.json())
        .then(data => {
          setTeachers(data.map(t => ({
            id: t.faculty_id,
            name: t.faculty_name
          })));
          setSelectedTeacher("");
          setSections([]);
        })
        .catch(console.error);
    }
  }, [selectedSubject]);

  // load sections by subject + faculty
  useEffect(() => {
    if (selectedSubject && selectedTeacher) {
      fetch(`http://localhost:3000/sections?subject_id=${selectedSubject}&faculty_id=${selectedTeacher}`)
        .then(res => res.json())
        .then(data => {
          setSections(data.map(sec => ({
            id: sec.section_id,
            name: sec.section_name
          })));
          setSelectedSection("");
        })
        .catch(console.error);
    }
  }, [selectedTeacher, selectedSubject]);

  return (
    <div style={{ backgroundColor: "white", padding: "40px", width: "1400px", minHeight: "100vh", margin: "0 auto", borderRadius: "20px", boxShadow: "0px 20px 40px gray" }}>

      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#4d77f6", padding: "14px 20px", borderRadius: "12px", marginBottom: "30px", color: "white" }}>
        <h2>Timetable App</h2>
        <button onClick={() => (window.location.href = "/")} style={{ background: "white", border: "none", borderRadius: "8px", padding: "8px 14px", fontWeight: "600", cursor: "pointer" }}>
          Logout
        </button>
      </header>

      <div style={{ display: "flex", gap: "30px" }}>
        <div style={{ width: "65%" }}>

          <h3>Academic Year</h3>
          <div style={{ display: "flex", gap: "15px" }}>
            {years.map(y => (
              <div key={y.year_id}
                onClick={() => setSelectedYear(y.year_id)}
                style={{
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  border: selectedYear === y.year_id ? "2px solid #3b82f6" : "1px solid #ccc",
                  background: selectedYear === y.year_id ? "#eff6ff" : "white"
                }}>
                {y.year_label}
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "25px" }}>Semester Type</h3>
          <div style={{ display: "flex", gap: "15px" }}>
            {["ODD", "EVEN"].map(type => (
              <div key={type}
                onClick={() => { setSelectedSemType(type); setSelectedSemNo(""); }}
                style={{
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  border: selectedSemType === type ? "2px solid #3b82f6" : "1px solid #ccc",
                  background: selectedSemType === type ? "#eff6ff" : "white"
                }}>
                {type}
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "25px" }}>Semester Number</h3>
          <div style={{ display: "flex", gap: "15px" }}>
            {(selectedSemType === "ODD" ? oddSems : evenSems).map(no => (
              <div key={no}
                onClick={() => setSelectedSemNo(no)}
                style={{
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  border: selectedSemNo === no ? "2px solid #3b82f6" : "1px solid #ccc",
                  background: selectedSemNo === no ? "#eff6ff" : "white"
                }}>
                {no}
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "25px" }}>Course</h3>
          <div style={{ display: "flex", gap: "15px" }}>
            {courses.map(c => (
              <div key={c.id}
                onClick={() => setSelectedCourse(c.id)}
                style={{
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  border: selectedCourse === c.id ? "2px solid #3b82f6" : "1px solid #ccc",
                  background: selectedCourse === c.id ? "#eff6ff" : "white"
                }}>
                {c.name}
              </div>
            ))}
          </div>

          {subjects.length > 0 && (
            <>
              <h3 style={{ marginTop: "25px" }}>Subject</h3>
              <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}>
                <option value="">Select subject</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </>
          )}

          {teachers.length > 0 && (
            <>
              <h3 style={{ marginTop: "25px" }}>Faculty</h3>
              {teachers.map(t => (
                <div key={t.id}
                  onClick={() => setSelectedTeacher(t.id)}
                  style={{
                    padding: "10px",
                    marginTop: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    border: selectedTeacher === t.id ? "2px solid #3b82f6" : "1px solid #ccc",
                    background: selectedTeacher === t.id ? "#eff6ff" : "white"
                  }}>
                  {t.name}
                </div>
              ))}
            </>
          )}

          {sections.length > 0 && (
            <>
              <h3 style={{ marginTop: "25px" }}>Section</h3>
              {sections.map(sec => (
                <div key={sec.id}
                  onClick={() => setSelectedSection(sec.id)}
                  style={{
                    padding: "10px",
                    marginTop: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    border: selectedSection === sec.id ? "2px solid #3b82f6" : "1px solid #ccc",
                    background: selectedSection === sec.id ? "#eff6ff" : "white"
                  }}>
                  {sec.name}
                </div>
              ))}
            </>
          )}
        </div>

        <div style={{ width: "35%" }}>
          <h3>Selection Summary</h3>
          <SummaryRow label="Year" value={years.find(y => y.year_id === selectedYear)?.year_label} />
          <SummaryRow label="Sem Type" value={selectedSemType} />
          <SummaryRow label="Semester" value={selectedSemNo} />
          <SummaryRow label="Course" value={courses.find(c => c.id === selectedCourse)?.name} />
          <SummaryRow label="Subject" value={subjects.find(s => s.id === selectedSubject)?.name} />
          <SummaryRow label="Faculty" value={teachers.find(t => t.id === selectedTeacher)?.name} />
          <SummaryRow label="Section" value={sections.find(s => s.id === selectedSection)?.name} />

          <button
            disabled={!selectedSection}
            onClick={() => navigate("/timetable", {
              state: {
                year_id: selectedYear,
                sem_id: selectedSemId,
                subject: selectedSubject,
                teacher: selectedTeacher,
                section: selectedSection
              }
            })}
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: selectedSection ? "#3b82f6" : "#cbd5e1",
              color: "white",
              fontWeight: "600",
              cursor: selectedSection ? "pointer" : "not-allowed"
            }}>
            Generate Timetable
          </button>
        </div>
      </div>
    </div>
  );
}

export default Main;
