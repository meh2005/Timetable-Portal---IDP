create database TimeTable;
use TimeTable;
CREATE TABLE courses (
  course_id INT AUTO_INCREMENT PRIMARY KEY,
  course_code VARCHAR(20) UNIQUE NOT NULL,   -- e.g. BTECH, MTECH, BSC
  course_name VARCHAR(100) NOT NULL
);
CREATE TABLE academic_years (
  year_id INT AUTO_INCREMENT PRIMARY KEY,
  year_label VARCHAR(9) UNIQUE NOT NULL      -- e.g. 2025-26
);
CREATE TABLE semesters (
  sem_id INT AUTO_INCREMENT PRIMARY KEY,
  sem_no INT NOT NULL,                       -- 1,2,3,4…
  sem_type ENUM('ODD','EVEN') NOT NULL,
  year_id INT NOT NULL,
  course_id INT NOT NULL,
  FOREIGN KEY (year_id) REFERENCES academic_years(year_id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
);
CREATE TABLE subjects (
  subject_id INT AUTO_INCREMENT PRIMARY KEY,
  subject_code VARCHAR(30) NOT NULL,         -- CSE 301 / AIML CSE 457
  subject_name VARCHAR(150) NOT NULL,
  sem_id INT NOT NULL,
  FOREIGN KEY (sem_id) REFERENCES semesters(sem_id) ON DELETE CASCADE
);
CREATE TABLE faculty (
  faculty_id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_name VARCHAR(120) NOT NULL,
  designation VARCHAR(80) NOT NULL
);
CREATE TABLE sections (
  section_id INT AUTO_INCREMENT PRIMARY KEY,
  section_name VARCHAR(20) NOT NULL,
  course_id INT NOT NULL,
  year_id INT NOT NULL,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
  FOREIGN KEY (year_id) REFERENCES academic_years(year_id) ON DELETE CASCADE
);
CREATE TABLE teaching_assignment (
  assign_id INT AUTO_INCREMENT PRIMARY KEY,
  subject_id INT NOT NULL,
  section_id INT NOT NULL,
  faculty_theory INT NULL,
  faculty_practical1 INT NULL,
  faculty_practical2 INT NULL,
  FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE,
  FOREIGN KEY (section_id) REFERENCES sections(section_id) ON DELETE CASCADE,
  FOREIGN KEY (faculty_theory) REFERENCES faculty(faculty_id) ON DELETE SET NULL,
  FOREIGN KEY (faculty_practical1) REFERENCES faculty(faculty_id) ON DELETE SET NULL,
  FOREIGN KEY (faculty_practical2) REFERENCES faculty(faculty_id) ON DELETE SET NULL,
  UNIQUE (subject_id, section_id)
);

CREATE TABLE time_slots (
  slot_id INT AUTO_INCREMENT PRIMARY KEY,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL
);
CREATE TABLE days (
  day_id INT AUTO_INCREMENT PRIMARY KEY,
  day_name VARCHAR(10) NOT NULL    -- Monday..Friday
);
CREATE TABLE timetable (
  timetable_id INT AUTO_INCREMENT PRIMARY KEY,
  section_id INT NOT NULL,
  day_id INT NOT NULL,
  slot_id INT NOT NULL,
  subject_id INT NOT NULL,
  faculty_id INT NOT NULL,
  room VARCHAR(30),
  semester INT NOT NULL,
  year_id INT NOT NULL,
  FOREIGN KEY (section_id) REFERENCES sections(section_id) ON DELETE CASCADE,
  FOREIGN KEY (day_id) REFERENCES days(day_id) ON DELETE CASCADE,
  FOREIGN KEY (slot_id) REFERENCES time_slots(slot_id) ON DELETE CASCADE,
  FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE,
  FOREIGN KEY (faculty_id) REFERENCES faculty(faculty_id) ON DELETE CASCADE,
  UNIQUE(section_id, day_id, slot_id)        -- prevents double booking
);


INSERT INTO courses (course_code, course_name) VALUES
('BTECH', 'B. Tech'),
('MTECH', 'M. Tech'),
('BSC', 'B. Sc'),
('MTECH_INT', 'M. Tech Integrated');
INSERT INTO academic_years (year_label) VALUES
('2024-25'),
('2025-26');
INSERT INTO semesters (sem_no, sem_type, year_id, course_id) VALUES
(1, 'ODD', 2, 1),
(3, 'ODD', 2, 1),
(5, 'ODD', 2, 1),
(7, 'ODD', 2, 1),
(2, 'EVEN', 2, 1),
(4, 'EVEN', 2, 1),
(6, 'EVEN', 2, 1),
(8, 'EVEN', 2, 1);
INSERT INTO days (day_name) VALUES
('Monday'),
('Tuesday'),
('Wednesday'),
('Thursday'),
('Friday');
INSERT INTO subjects (subject_code, subject_name, sem_id) VALUES
("CSE 101", "Fundamentals of Computing and Programming in C", 1),
("CSE 202", "Object Oriented Programming with C++", 2),
("CSE 204", "Design and Analysis of Algorithms", 2),
("CSE 301", "Computer Networks", 3),
("CSE 302", "Operating Systems", 3),
("CSE 303", "Machine Learning", 3),
("CSE 305", "Computer Organization and Architecture", 3),
("AIML CSE 457", "Deep Learning", 4),
("AIML CSE 458", "Principles of Soft Computing", 4),
("BDA CSE 466", "Information Retrieval", 4),
("BDA CSE 465", "Principles of Big Data Management", 4),
("DCC CSE 469", "Edge Computing", 4),
("DCC CSE 470", "Service Oriented Computing", 4),
("CYS CSE 461", "Vulnerability Analysis and Cyber Forensics", 4),
("CYS CSE 462", "Blockchain Technology", 4);

INSERT INTO time_slots (start_time, end_time) VALUES
('09:00:00','09:50:00'),
('10:00:00','10:50:00'),
('11:00:00','11:50:00'),
('12:00:00','12:50:00'),
('01:00:00','01:50:00'),
('02:00:00','02:50:00'),
('03:00:00','03:50:00'),
('04:00:00','05:30:00');

INSERT INTO faculty (faculty_name, designation) VALUES
('Dr. Murali krishna Enduri', 'Associate Professor & HOD'),
('Prof. Niraj Upadhayaya', 'Professor'),
('Prof. Krovi Raja Sekhar', 'Professor & CEO Hatchlab Research Centre'),
('Dr.Jatindra Kumar Dash', 'Associate Professor & Associate Dean-SEAS'),
('Dr. Sobin', 'Associate Professor'),
('Dr.Ashok Kumar Pradhan', 'Associate Professor'),
('Dr.Priyanka', 'Associate Professor'),
('Dr. Satish Anamalamudi', 'Associate Professor'),
('Dr. Manikandan V M', 'Associate Professor'),
('Dr. Jaya Lakshmi Tangirala', 'Assistant Professor'),
('Dr. Amit Kumar Mandal', 'Associate Professor'),
('Dr. Ravi Kant Kumar', 'Assistant Professor'),
('Dr. Manjula R', 'Assistant Professor'),
('Dr. Shuvendu Rana', 'Assistant Professor'),
('Dr. Ashu Abdul', 'Associate Professor'),
('Dr. Neeraj Kumar Sharma', 'Assistant Professor'),
('Dr. Sriramulu Bojjagani', 'Assistant Professor'),
('Dr. Dinesh Reddy Vemula', 'Assistant Professor'),
('Dr. Saleti Sumalatha', 'Assistant Professor'),
('Dr. Sambit Kumar Mishra', 'Assistant Professor'),
('Dr. Rajiv Senapati', 'Assistant Professor'),
('Dr. Niladri Sett', 'Assistant Professor'),
('Dr. Ajay', 'Assistant Professor'),
('Dr. Kshirasagara Sahoo', 'Assistant Professor'),
('Dr. Md. Muzakkir Hussain', 'Assistant Professor'),
('Dr. Morampudi Mahesh Kumar', 'Assistant Professor'),
('Dr. Subhankar Ghatak', 'Assistant Professor'),
('Dr. Sanjay Kumar', 'Assistant Professor'),
('Dr. Pandu Sowkuntla', 'Assistant Professor'),
('Dr. Amit Kumar Singh', 'Assistant Professor'),
('Dr.Kalluri Hemantha Kumar', 'Assistant Professor'),
('Dr. Mahamkali Naveen Kumar', 'Assistant Professor'),
('Dr. Banee Bandana Das', 'Assistant Professor'),
('Dr. Abinash Pujahari', 'Assistant Professor'),
('Dr. Elakkiya E', 'Assistant Professor'),
('Dr. Mudigonda Krishna Siva Prasad', 'Assistant Professor'),
('Dr. Mudassir Rafi', 'Assistant Professor'),
('Dr. Randhir Kumar', 'Assistant Professor'),
('Dr. Hema Kumar Yarnagula', 'Assistant Professor'),
('Dr. Kakumani K C Deepthi', 'Assistant Professor'),
('Dr. Nunna Satya Krishna', 'Assistant Professor'),
('Dr. Prasanthi Boyapati', 'Assistant Professor'),
('Dr. Anil Carie Chettupally', 'Assistant Professor'),
('Dr. Pratik Roy', 'Assistant Professor'),
('Dr. Ramesh Kumar', 'Assistant Professor'),
('Dr. Uma Sankararao Varri', 'Assistant Professor'),
('Dr. Debabrata Senapati', 'Assistant Professor'),
('Dr. Anirban Bhar', 'Assistant Professor'),
('Dr. B. Deepak Raj', 'Assistant Professor'),
('Dr. Anitha Rani', 'Assistant Professor'),
('Dr. Shaiju Panchikkil', 'Assistant Professor'),
('Dr. Anusha Nalajala', 'Assistant Professor'),
('Dr. Boddu L V Siva Rama Krishna', 'Assistant Professor'),
('Dr. Sawan Rai', 'Assistant Professor'),
('Dr. Firoj Gazi', 'Assistant Professor'),
('Dr. Sugyan Kumar Mishra', 'Assistant Professor'),
('Dr.Edukondalu Chappidi', 'Assistant Professor'),
('Dr. Tonmoya Sarmah', 'Assistant Professor'),
('Dr. Isunuri Bala Venkateswarlu', 'Assistant Professor'),
('Dr. Sarvani Anandarao', 'Assistant Professor'),
('Dr. K V T K N Prashanth', 'Assistant Professor'),
('Dr. Awadhesh Dixit', 'Assistant Professor'),
('Dr. Bhaskara Santhosh Egala', 'Assistant Professor'),
('Dr. P N V Syamala Rao M', 'Assistant Professor'),
('Mr. Ajay Dilip Kumar Marapatla', 'Assistant Professor'),
('Dr. Abhijit Dasgupta', 'Assistant Professor'),
('Mr. Singarapu Pavan Kumar', 'Assistant Professor'),
('Mr. Vamshi Vijay Krishna Jeripotula', 'Assistant Professor'),
('Mr. Naresh Babu Kakarla', 'Assistant Professor'),
('Dr. Sasmita Rout', 'Assistant Professor'),
('Dr. Rajesh Yelchuri', 'Assistant Professor'),
('Dr. Susmi Jacob', 'Assistant Professor'),
('Dr. Mohammad Abdussami', 'Assistant Professor'),
('Dr. Mallavalli Sitha Ram', 'Assistant Professor'),
('Dr. Aswani Devi Aguru', 'Assistant Professor'),
('Dr. Suresh Kumar Kanaparthi', 'Assistant Professor'),
('Dr. V Ramanjaneyulu Yannam', 'Assistant Professor'),
('Dr. Dilip Kumar Vallabhadas', 'Assistant Professor'),
('Dr. Mohammad Asif Thanedar', 'Assistant Professor'),
('Dr. Srinivas Arukonda', 'Assistant Professor'),
('Dr. Venkata Sreekanth Balijabudda', 'Assistant Professor'),
('Dr. Achala Shakya', 'Assistant Professor'),
('Mr. Prasant Kumar Mohanty', 'Assistant Professor'),
('Dr. Nelatoori Kiran Babu', 'Assistant Professor'),
('Dr. Gyanajyoti Routray', 'Assistant Professor'),
('Dr. V R P S Sastry Yadavilli', 'Assistant Professor'),
('Dr. Bidhan Barai', 'Assistant Professor'),
('Dr. Ananya Mahanti', 'Assistant Professor'),
('Dr. Chandana Gowri Doddi', 'Assistant Professor'),
('Dr. Adusumilli Vijaya Bhaskar', 'Assistant Professor'),
('Mr. Sivapuram Arunkumar', 'Assistant Professor'),
('Dr. Shaik John Saida', 'Assistant Professor'),
('Mr.Mithinti Srikanth', 'Assistant Professor'),
('Dr. Lipismita Panigrahi', 'Assistant Professor'),
('Mr. Ch Sree Kumar', 'Assistant Professor'),
('Dr. K Sowjanya', 'Assistant Professor'),
('Dr. Prasun Dutta', 'Assistant Professor'),
('Dr. Sukanya Samanta', 'Assistant Professor'),
('Dr. Varsha Santosh Sambhaje', 'Assistant Professor'),
('Dr.Bhagwat Ram', 'Assistant Professor'),
('Mr. Shaik Rafi', 'Assistant Professor'),
('Mr. Kammula Sunil Kumar', 'Assistant Professor'),
('Mr. Gudla Raju', 'Assistant Professor'),
('Dr. Chindukuri Mallikarjuna', 'Assistant Professor'),
('Mr. Yara Srinivas', 'Assistant Professor'),
('Mr. Jammula Varun Chandra', 'Assistant Professor'),
('Ms. Matta Krishna Kumari', 'Assistant Professor'),
('Dr. Md. Nasir', 'Assistant Professor'),
('Dr. Shadab Ahmad', 'Assistant Professor'),
('Dr. Santanu Mandal', 'Assistant Professor'),
('Mr. Punuri Sudheer Babu', 'Assistant Professor'),
('Dr. Rahul Das Gupta', 'Assistant Professor'),
('Dr. Kommanduri Rangachary', 'Assistant Professor'),
('Ms. Ruelia Saha', 'Assistant Professor'),
('Dr. Chillara Anil Kumar', 'Assistant Professor'),
('Dr. Punyashlok Daash', 'Assistant Professor'),
('Mr. Imandi Raju', 'Assistant Professor'),
('Mr. Sushovan Khatua', 'Assistant Professor'),
('Dr. Subhajit Sahu', 'Assistant Professor'),
('Mr. Sayan Ghosh', 'Assistant Professor'),
('Dr. Paramita Ray', 'Assistant Professor'),
('Mr. Madhusudan Naik', 'Assistant Professor'),
('Ms. Tabiya Manzoor Beigh', 'Assistant Professor'),
('Mr. Piyush Kumar', 'Assistant Professor'),
('Mr. Rijvan Beg', 'Assistant Professor'),
('Mr. Mahendra Kumar Jhariya', 'Assistant Professor'),
('Dr. Dipankar Kundu', 'Assistant Professor'),
('Ms. Arani Tiwari', 'Assistant Professor'),
('Mr. Yelleti Vivek', 'Assistant Professor'),
('Mr. Sravan S S', 'Assistant Professor'),
('Dr. Prabhujit Mohapatra', 'Assistant Professor'),
('Dr. Rama Ranjan Panda', 'Assistant Professor'),
('Dr. Syed Sameen Ahmad Rizvi', 'Assistant Professor'),
('Dr. Surochita Pal', 'Assistant Professor'),
('Dr. Priya K V', 'Assistant Professor'),
('Dr. Yasir Afaq', 'Assistant Professor'),
('Dr. Sahadeb Shit', 'Assistant Professor'),
('Mr. Kunal Biswas', 'Assistant Professor'),
('Mr. Sidharth Samal', 'Assistant Professor'),
('Dr. Sandip Kumar Mondal', 'Assistant Professor'),
('Dr. Asit Kumar Das', 'Assistant Professor'),
('Mr. Junaid Alam', 'Assistant Professor'),
('Mr. Saurav Tripathi', 'Assistant Professor'),
('Mr. Ajeet Pandey', 'Assistant Professor'),
('Dr. Abhaya Kumar Pradhan', 'Assistant Professor'),
('Mr. Narendra Singh', 'Assistant Professor'),
('Mr. Bojja Venu', 'Assistant Professor'),
('Dr. Tamizharasan Kanagamani', 'Assistant Professor'),
('Mr. Jinaga Tulasiram', 'Assistant Professor'),
('Dr. Kartick Chandra Mondal', 'Associate Professor'),
('Dr. Anindita Sarkar', 'Assistant Professor'),
('Mr. Prince Kumar', 'Assistant Professor'),
('Ms. Chintalapudi V N U Bharathi Murthy', 'Assistant Professor'),
('Mr. Cheemaladinne Kondaiah', 'Assistant Professor'),
('Dr. Ikkurthi Bhanu Prasad', 'Assistant Professor'),
('Mr. Avinash Trivedi', 'Assistant Professor'),
('Dr. Vishnu Chandrabanshi', 'Assistant Professor'),
('Dr. Amit Gupta', 'Assistant Professor'),
('Dr. Yandrapati Prakash Babu', 'Assistant Professor'),
('Dr. Anila Makkapati', 'Assistant Professor'),
('Dr. Nihar Ranjan Pradhan', 'Assistant Professor'),
('Mr. Nilin Prabhaker', 'Assistant Professor'),
('Mr. Vetagiri Advaitha', 'Assistant Professor'),
('Mr. Aditya Kumar', 'Assistant Professor'),
('Dr. Aditya Kumar Sahu', 'Assistant Professor'),
('Mr. Vinnakota Saran Chaitanya', 'Assistant Professor'),
('Dr. Raushan Kumar Singh', 'Assistant Professor'),
('Mr. Mudavath Ravi', 'Assistant Professor'),
('Dr. P.Naga Sravanthi', 'Assistant Professor'),
('Ms. Sikhinam Nagamani', 'Assistant Professor'),
('Mr. Balvinder Singh Bondili', 'Assistant Professor'),
('Mr. Srikanth Lukka', 'Assistant Professor'),
('Dr. Roopa Tirumalasetti', 'Assistant Professor'),
('Mr. S Gavaskar', 'Assistant Professor'),
('Mr. P. Udayaraju', 'Assistant Professor'),
('Mr. Shaik Johny Basha', 'Assistant Professor'),
('Mr. Adalf Mullainathan', 'Assistant Professor'),
('Dr. Guggilam Venkata Vidya lakshmi', 'Assistant Professor'),
('Mr. Ayush Bijoura', 'Assistant Professor'),
('Mr. C Bhanu Prakash', 'Assistant Professor'),
('Mr. Ajay Sahu', 'Assistant Professor'),
('Mr. Ramesh Sahoo', 'Assistant Professor'),
('Ms. Arani Tiwari', 'Assistant Professor'),
('Ms. Thangellamudi Anitha Kumari', 'Assistant Professor');


INSERT INTO sections (section_name, course_id, year_id) VALUES
('A', 1, 2),
('B', 1, 2);

-- Sem 1 → subject_id 1 → faculty_id 1
INSERT INTO teaching_assignment (subject_id, section_id, faculty_theory)
VALUES (1, 1, 1), (1, 2, 1);

-- Sem 3 → subject_id 4 → faculty_id 2
INSERT INTO teaching_assignment (subject_id, section_id, faculty_theory)
VALUES (4, 1, 2), (4, 2, 2);

INSERT INTO sections (section_name, course_id, year_id) VALUES
('A', 1, 2),
('B', 1, 2);

