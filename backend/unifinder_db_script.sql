
CREATE DATABASE 'unifinder_db';

--
-- Table structure for table `course`
--

CREATE TABLE `course` (
  `course_id` int(11) NOT NULL,
  `course_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `course_seq`
--

CREATE TABLE `course_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `course_seq`
--

INSERT INTO `course_seq` (`next_val`) VALUES
(1);

-- --------------------------------------------------------

--
-- Table structure for table `district`
--

CREATE TABLE `district` (
  `district_id` int(11) NOT NULL,
  `district_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `district_course`
--

CREATE TABLE `district_course` (
  `z_score` double NOT NULL,
  `course_id` int(11) NOT NULL,
  `district_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `district_seq`
--

CREATE TABLE `district_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `district_seq`
--

INSERT INTO `district_seq` (`next_val`) VALUES
(1);

-- --------------------------------------------------------

--
-- Table structure for table `product_tbl`
--

CREATE TABLE `product_tbl` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `price` double NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `product_tbl_seq`
--

CREATE TABLE `product_tbl_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `product_tbl_seq`
--

INSERT INTO `product_tbl_seq` (`next_val`) VALUES
(1);

-- --------------------------------------------------------

--
-- Table structure for table `stream`
--

CREATE TABLE `stream` (
  `stream_id` int(11) NOT NULL,
  `stream_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `stream_course`
--

CREATE TABLE `stream_course` (
  `course_id` int(11) NOT NULL,
  `stream_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `stream_seq`
--

CREATE TABLE `stream_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `stream_seq`
--

INSERT INTO `stream_seq` (`next_val`) VALUES
(1);

-- --------------------------------------------------------

--
-- Table structure for table `university`
--

CREATE TABLE `university` (
  `university_id` int(11) NOT NULL,
  `university_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `university_course`
--

CREATE TABLE `university_course` (
  `course_id` int(11) NOT NULL,
  `university_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `university_seq`
--

CREATE TABLE `university_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `university_seq`
--

INSERT INTO `university_seq` (`next_val`) VALUES
(1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `course`
--
ALTER TABLE `course`
  ADD PRIMARY KEY (`course_id`);

--
-- Indexes for table `district`
--
ALTER TABLE `district`
  ADD PRIMARY KEY (`district_id`);

--
-- Indexes for table `district_course`
--
ALTER TABLE `district_course`
  ADD PRIMARY KEY (`course_id`,`district_id`),
  ADD KEY `FK1yv3j5ujbp4qnjf7h147gr7n0` (`district_id`);

--
-- Indexes for table `product_tbl`
--
ALTER TABLE `product_tbl`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `stream`
--
ALTER TABLE `stream`
  ADD PRIMARY KEY (`stream_id`);

--
-- Indexes for table `stream_course`
--
ALTER TABLE `stream_course`
  ADD PRIMARY KEY (`course_id`,`stream_id`),
  ADD KEY `FKkl7ve9dbyi0vmj52hfroablga` (`stream_id`);

--
-- Indexes for table `university`
--
ALTER TABLE `university`
  ADD PRIMARY KEY (`university_id`);

--
-- Indexes for table `university_course`
--
ALTER TABLE `university_course`
  ADD PRIMARY KEY (`course_id`,`university_id`),
  ADD KEY `FKfrd53ithrx75s390awhwrjl0w` (`university_id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `district_course`
--
ALTER TABLE `district_course`
  ADD CONSTRAINT `FK1yv3j5ujbp4qnjf7h147gr7n0` FOREIGN KEY (`district_id`) REFERENCES `district` (`district_id`),
  ADD CONSTRAINT `FK7dmt8272f1etq8uik84ri1wtr` FOREIGN KEY (`course_id`) REFERENCES `course` (`course_id`);

--
-- Constraints for table `stream_course`
--
ALTER TABLE `stream_course`
  ADD CONSTRAINT `FKhyhlil25byauqnpklpldgd8c8` FOREIGN KEY (`course_id`) REFERENCES `course` (`course_id`),
  ADD CONSTRAINT `FKkl7ve9dbyi0vmj52hfroablga` FOREIGN KEY (`stream_id`) REFERENCES `stream` (`stream_id`);

--
-- Constraints for table `university_course`
--
ALTER TABLE `university_course`
  ADD CONSTRAINT `FKfekhm1qx3gc3ymcemc9sgkyka` FOREIGN KEY (`course_id`) REFERENCES `course` (`course_id`),
  ADD CONSTRAINT `FKfrd53ithrx75s390awhwrjl0w` FOREIGN KEY (`university_id`) REFERENCES `university` (`university_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;


-- Insert statements

-- University
INSERT INTO university (university_name) VALUES
('University of Colombo'),
('University of Peradeniya'),
('University of Sri Jayewardenepura'),
('University of Kelaniya'),
('University of Moratuwa'),
('University of Jaffna'),
('University of Ruhuna'),
('Eastern University'),
('South Eastern University'),
('Rajarata University'),
('Sabaragamuwa University'),
('Wayamba University'),
('Uva Wellassa University'),
('University of the Visual & Performing Arts'),
('Gampaha Wickramarachchi University of Indigenous Medicine'),
('University of Vavuniya'),
('The Open University'),
('University of Colombo School of Computing'),
('Swami Vipulananda Institute of Aesthetic Studies'),
('Sripalee Campus, University of Colombo'),
('Trincomalee Campus of the Eastern University');

-- Stream
INSERT INTO c (stream_name) VALUES
('Arts'),
('Commerce'),
('Biological Science'),
('Physical Science'),
('Engineering Technology'),
('Biosystems Technology'),
('Other');

-- District
INSERT INTO district (district_name) VALUES
('Ampara'),
('Anuradhapura'),
('Badulla'),
('Batticaloa'),
('Colombo'),
('Galle'),
('Gampaha'),
('Hambantota'),
('Jaffna'),
('Kalutara'),
('Kandy'),
('Kegalle'),
('Kilinochchi'),
('Kurunegala'),
('Mannar'),
('Matale'),
('Matara'),
('Monaragala'),
('Mullaitivu'),
('Nuwara Eliya'),
('Polonnaruwa'),
('Puttalam'),
('Ratnapura'),
('Trincomalee'),
('Vavuniya');

-- Course
INSERT INTO course (course_name) VALUES
('Arts'),
('Arts (SP)'),
('Arts (SAB)'),
('Communication Studies'),
('Peace and Conflict Resolution'),
('Islamic Studies'),
('Arabic Language'),
('Teaching English as a Second Language (TESL)'),
('Music, Dance, Drama & Theatre and Visual Arts offered by the University of the Visual and Performing Art'),
('Music, Dance and Art & Design offered by the University of Jaffna'),
('Music, Dance, Drama & Theatre and Visual & Technological Arts offered by the Swami Vipulananda Institute of Aesthetic Studies of the Eastern University'),
('Music offered by the University of Sri Jayewardenepura'),
('Social Work'),
('Arts - Information Technology'),
('Management'),
('Management (Public) Honours'),
('Real Estate Management and Valuation'),
('Commerce'),
('Management Studies (TV)'),
('Business Information Systems (Honours) (BIS)'),
('Accounting Information Systems'),
('Banking and Insurance'),
('Medicine/Dental Surgery/Veterinary Science'),
('Agricultural Technology & Management'),
('Agriculture'),
('Food Science & Nutrition'),
('Food Science & Technology'),
('Ayurvedic Medicine and Surgery'),
('Unani Medicine and Surgery'),
('Siddha Medicine and Surgery'),
('Biological Science'),
('Applied Sciences (Biological Science)'),
('Health Promotion'),
('Nursing'),
('Pharmacy'),
('Medical Laboratory Sciences'),
('Radiography'),
('Physiotherapy'),
('Biochemistry & Molecular Biology'),
('Fisheries & Marine Sciences'),
('Environmental Conservation & Management'),
('Animal Science & Fisheries'),
('Food Production & Technology Management'),
('Agricultural Resource Management and Technology'),
('Agribusiness Management'),
('Green Technology'),
('Animal Production and Food Technology'),
('Export Agriculture'),
('Aquatic Resources Technology'),
('Occupational Therapy'),
('Optometry'),
('Applied Chemistry'),
('Indigenous Medicinal Resources'),
('Aquatic Bioresources'),
('Urban Bioresources'),
('Medical Imaging Technology'),
('Engineering'),
('Engineering (EM) - Earth Resources Engineering'),
('Engineering (TM) - Textile & Apparel Engineering'),
('Transport Management & Logistics Engineering (TMLE)'),
('Physical Science'),
('Computer Science'),
('Applied Sciences (Physical Science)'),
('Industrial Statistics & Mathematical Finance'),
('Statistics & Operations Research'),
('Computing & Information Systems'),
('Physical Science - ICT'),
('Artificial Intelligence'),
('Electronics and Computer Science'),
('Data Science'),
('Engineering Technology (ET)'),
('Biosystems Technology (BST)'),
('Information Technology (IT)'),
('Management and Information Technology (MIT)'),
('Quantity Surveying'),
('Surveying Science'),
('Town & Country Planning'),
('Architecture'),
('Fashion Design & Product Development'),
('Lanscape Architecture'),
('Design'),
('Law'),
('Facilities Management'),
('Management and Information Technology (SEUSL)'),
('Science and Technology'),
('Computer Science & Technology'),
('Entrepreneurship and Management'),
('Industrial Information Technology'),
('Mineral Resources and Technology'),
('Hospitality, Tourism and Events Management'),
('Physical Education'),
('Sports Science & Management'),
('Speech and Hearing Sciences'),
('Information Technology & Management'),
('Tourism & Hospitality Management'),
('Information Systems'),
('Translation Studies'),
('Film & Television Studies'),
('Project Management'),
('Information and Communication Technology (ICT)'),
('Software Engineering'),
('Food Business Management'),
('Marine and Fresh Water Sciences'),
('Business Science'),
('Financial Engineering'),
('Geographical Information Science'),
('Financial Mathematics and Industrial Statistics'),
('Human Resource Development'),
('Health Information and Communication Technology'),
('Health Tourism and Hospitality Management'),
('Biomedical Technology'),
('Indigenous Pharmaceutical Technology'),
('Yoga and Parapsychology'),
('Social Studies in Indigenous Knowledge'),
('Financial Economics'),
('English Language & Applied Linguistics'),
('Creative Music Technology and Production'),
('Plantation Management and Technology'),
('Primary Education');