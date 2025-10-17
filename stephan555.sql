-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: May 12, 2024 at 12:25 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.1.17

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `stephan555`
--

-- --------------------------------------------------------

--
-- Table structure for table `course`
--

CREATE TABLE `course` (
  `course_id` int(11) NOT NULL,
  `course_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `course`
--

INSERT INTO `course` (`course_id`, `course_name`) VALUES
(1, 'Arts (SP)'),
(2, 'Arts (SAB)'),
(3, 'Communication Studies'),
(4, 'Peace and Conflict Resolution'),
(5, 'Islamic Studies'),
(6, 'Arabic Language'),
(7, 'Teaching English as a Second Language (TESL)'),
(8, 'Music, Dance, Drama & Theatre and Visual Arts offered by the University of the Visual and Performing Art'),
(9, 'Music, Dance and Art & Design offered by the University of Jaffna'),
(10, 'Music, Dance, Drama & Theatre and Visual & Technological Arts offered by the Swami Vipulananda Institute of Aesthetic Studies of the Eastern University'),
(11, 'Music offered by the University of Sri Jayewardenepura'),
(12, 'Social Work'),
(13, 'Arts - Information Technology'),
(14, 'Management'),
(15, 'Management (Public) Honours'),
(16, 'Real Estate Management and Valuation'),
(17, 'Commerce'),
(18, 'Management Studies (TV)'),
(19, 'Business Information Systems (Honours) (BIS)'),
(20, 'Accounting Information Systems'),
(21, 'Banking and Insurance'),
(22, 'Medicine/Dental Surgery/Veterinary Science'),
(23, 'Agricultural Technology & Management'),
(24, 'Agriculture'),
(25, 'Food Science & Nutrition'),
(26, 'Food Science & Technology'),
(27, 'Ayurvedic Medicine and Surgery'),
(28, 'Unani Medicine and Surgery'),
(29, 'Siddha Medicine and Surgery'),
(30, 'Biological Science'),
(31, 'Applied Sciences (Biological Science)'),
(32, 'Health Promotion'),
(33, 'Nursing'),
(34, 'Pharmacy'),
(35, 'Medical Laboratory Sciences'),
(36, 'Radiography'),
(37, 'Physiotherapy'),
(38, 'Biochemistry & Molecular Biology'),
(39, 'Fisheries & Marine Sciences'),
(40, 'Environmental Conservation & Management'),
(41, 'Animal Science & Fisheries'),
(42, 'Food Production & Technology Management'),
(43, 'Agricultural Resource Management and Technology'),
(44, 'Agribusiness Management'),
(45, 'Green Technology'),
(46, 'Animal Production and Food Technology'),
(47, 'Export Agriculture'),
(48, 'Aquatic Resources Technology'),
(49, 'Occupational Therapy'),
(50, 'Optometry'),
(51, 'Applied Chemistry'),
(52, 'Indigenous Medicinal Resources'),
(53, 'Aquatic Bioresources'),
(54, 'Urban Bioresources'),
(55, 'Medical Imaging Technology'),
(56, 'Engineering'),
(57, 'Engineering (EM) - Earth Resources Engineering'),
(58, 'Engineering (TM) - Textile & Apparel Engineering'),
(59, 'Transport Management & Logistics Engineering (TMLE)'),
(60, 'Physical Science'),
(61, 'Computer Science'),
(62, 'Applied Sciences (Physical Science)'),
(63, 'Industrial Statistics & Mathematical Finance'),
(64, 'Statistics & Operations Research'),
(65, 'Computing & Information Systems'),
(66, 'Physical Science - ICT'),
(67, 'Artificial Intelligence'),
(68, 'Electronics and Computer Science'),
(69, 'Data Science'),
(70, 'Engineering Technology (ET)'),
(71, 'Biosystems Technology (BST)'),
(72, 'Information Technology (IT)'),
(73, 'Management and Information Technology (MIT)'),
(74, 'Quantity Surveying'),
(75, 'Surveying Science'),
(76, 'Town & Country Planning'),
(77, 'Architecture'),
(78, 'Fashion Design & Product Development'),
(79, 'Lanscape Architecture'),
(80, 'Design'),
(81, 'Law'),
(82, 'Facilities Management'),
(83, 'Management and Information Technology (SEUSL)'),
(84, 'Science and Technology'),
(85, 'Computer Science & Technology'),
(86, 'Entrepreneurship and Management'),
(87, 'Industrial Information Technology'),
(88, 'Mineral Resources and Technology'),
(89, 'Hospitality, Tourism and Events Management'),
(90, 'Physical Education'),
(91, 'Sports Science & Management'),
(92, 'Speech and Hearing Sciences'),
(93, 'Information Technology & Management'),
(94, 'Tourism & Hospitality Management'),
(95, 'Information Systems'),
(96, 'Translation Studies'),
(97, 'Film & Television Studies'),
(98, 'Project Management'),
(99, 'Information and Communication Technology (ICT)'),
(100, 'Software Engineering'),
(101, 'Food Business Management'),
(102, 'Marine and Fresh Water Sciences'),
(103, 'Business Science'),
(104, 'Financial Engineering'),
(105, 'Geographical Information Science'),
(106, 'Financial Mathematics and Industrial Statistics'),
(107, 'Human Resource Development'),
(108, 'Health Information and Communication Technology'),
(109, 'Health Tourism and Hospitality Management'),
(110, 'Biomedical Technology'),
(111, 'Indigenous Pharmaceutical Technology'),
(112, 'Yoga and Parapsychology'),
(113, 'Social Studies in Indigenous Knowledge'),
(114, 'Financial Economics'),
(115, 'English Language & Applied Linguistics'),
(116, 'Creative Music Technology and Production'),
(117, 'Plantation Management and Technology'),
(118, 'Primary Education'),
(119, 'Arts');

-- --------------------------------------------------------

--
-- Table structure for table `district`
--

CREATE TABLE `district` (
  `district_id` int(11) NOT NULL,
  `district_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `district`
--

INSERT INTO `district` (`district_id`, `district_name`) VALUES
(1, 'Ampara'),
(2, 'Anuradhapura'),
(3, 'Badulla'),
(4, 'Batticaloa'),
(5, 'Colombo'),
(6, 'Galle'),
(7, 'Gampaha'),
(8, 'Hambantota'),
(9, 'Jaffna'),
(10, 'Kalutara'),
(11, 'Kandy'),
(12, 'Kegalle'),
(13, 'Kilinochchi'),
(14, 'Kurunegala'),
(15, 'Mannar'),
(16, 'Matale'),
(17, 'Matara'),
(18, 'Monaragala'),
(19, 'Mullaitivu'),
(20, 'Nuwara Eliya'),
(21, 'Polonnaruwa'),
(22, 'Puttalam'),
(23, 'Ratnapura'),
(24, 'Trincomalee'),
(25, 'Vavuniya');

-- --------------------------------------------------------

--
-- Table structure for table `district_course`
--

CREATE TABLE `district_course` (
  `course_id` int(11) NOT NULL,
  `district_id` int(11) NOT NULL,
  `z_score` float NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `district_course`
--

INSERT INTO `district_course` (`course_id`, `district_id`, `z_score`) VALUES
(1, 1, 1.125),
(2, 1, 1.6),
(2, 2, 1.11),
(3, 1, 1.1),
(16, 1, 2.456),
(22, 5, 2.3291),
(36, 25, 2.22),
(108, 2, 1.23),
(108, 5, 1.23),
(115, 2, 1.23),
(115, 5, 1.23);

-- --------------------------------------------------------

--
-- Table structure for table `product_tbl`
--

CREATE TABLE `product_tbl` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `price` double NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `product_tbl_seq`
--

CREATE TABLE `product_tbl_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stream`
--

INSERT INTO `stream` (`stream_id`, `stream_name`) VALUES
(1, 'Arts'),
(2, 'Commerce'),
(3, 'Biological Science'),
(4, 'Physical Science'),
(5, 'Engineering Technology'),
(6, 'Biosystems Technology'),
(7, 'Other');

-- --------------------------------------------------------

--
-- Table structure for table `stream_course`
--

CREATE TABLE `stream_course` (
  `course_id` int(11) NOT NULL,
  `stream_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stream_course`
--

INSERT INTO `stream_course` (`course_id`, `stream_id`) VALUES
(1, 1),
(2, 1),
(2, 3),
(3, 1),
(14, 2),
(16, 1),
(116, 7);

-- --------------------------------------------------------

--
-- Table structure for table `student_result`
--

CREATE TABLE `student_result` (
  `student_index` varchar(255) NOT NULL,
  `district_rank` varchar(255) DEFAULT NULL,
  `fullname` varchar(255) DEFAULT NULL,
  `island_rank` varchar(255) DEFAULT NULL,
  `stream` varchar(255) DEFAULT NULL,
  `subject1` varchar(255) DEFAULT NULL,
  `subject2` varchar(255) DEFAULT NULL,
  `subject3` varchar(255) DEFAULT NULL,
  `zscore` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `student_result`
--

INSERT INTO `student_result` (`student_index`, `district_rank`, `fullname`, `island_rank`, `stream`, `subject1`, `subject2`, `subject3`, `zscore`) VALUES
('123456789', '123', 'Stephan', '350', 'Art', 'Politics (A)', 'ICT (B)', 'History (B)', '1.6'),
('25665233', '200', 'Kamal Perera', '1560', 'Maths', 'Combined Maths (B)', 'Physics (C)', 'Chemistry (C)', '0.56'),
('3234234234', '123', 'Sunil Gamage', '2136', 'Arts', 'Sinhala (A)', 'BS (A)', 'ICT (C)', '1.55');

-- --------------------------------------------------------

--
-- Table structure for table `university`
--

CREATE TABLE `university` (
  `university_id` int(11) NOT NULL,
  `university_name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `university`
--

INSERT INTO `university` (`university_id`, `university_name`) VALUES
(1, 'University of Colombo'),
(2, 'University of Peradeniya'),
(3, 'University of Sri Jayewardenepura'),
(4, 'University of Kelaniya'),
(5, 'University of Moratuwa'),
(6, 'University of Jaffna'),
(7, 'University of Ruhuna'),
(8, 'Eastern University'),
(9, 'South Eastern University'),
(10, 'Rajarata University'),
(11, 'Sabaragamuwa University'),
(12, 'Wayamba University'),
(13, 'Uva Wellassa University'),
(14, 'University of the Visual & Performing Arts'),
(15, 'Gampaha Wickramarachchi University of Indigenous Medicine'),
(16, 'University of Vavuniya'),
(17, 'The Open University'),
(18, 'University of Colombo School of Computing'),
(19, 'Swami Vipulananda Institute of Aesthetic Studies'),
(20, 'Sripalee Campus, University of Colombo'),
(21, 'Trincomalee Campus of the Eastern University');

-- --------------------------------------------------------

--
-- Table structure for table `university_course`
--

CREATE TABLE `university_course` (
  `course_id` int(11) NOT NULL,
  `university_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `university_course`
--

INSERT INTO `university_course` (`course_id`, `university_id`) VALUES
(1, 1),
(1, 2),
(2, 2),
(2, 4),
(3, 1),
(3, 4),
(16, 4),
(32, 10),
(119, 21);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) NOT NULL,
  `address` varchar(255) NOT NULL,
  `birthday` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `address`, `birthday`, `email`, `first_name`, `gender`, `last_name`, `password`) VALUES
(1, 'Thummodara,Kuliyapitiya', '2024-04-18', 'mssellapperuma@gmail.com', 'Mayura Sandakalum', 'male', 'Sellapperuma', '$2a$10$hr804jiS9dBl84vviWKnReiSXL60dpIrcHi1RMcKoYAzT0r2b6dqi');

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
  ADD PRIMARY KEY (`course_id`,`district_id`);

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
  ADD PRIMARY KEY (`course_id`,`stream_id`);

--
-- Indexes for table `student_result`
--
ALTER TABLE `student_result`
  ADD PRIMARY KEY (`student_index`);

--
-- Indexes for table `university`
--
ALTER TABLE `university`
  ADD PRIMARY KEY (`university_id`);

--
-- Indexes for table `university_course`
--
ALTER TABLE `university_course`
  ADD PRIMARY KEY (`course_id`,`university_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_6dotkott2kjsp8vw4d0m25fb7` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `course`
--
ALTER TABLE `course`
  MODIFY `course_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=120;

--
-- AUTO_INCREMENT for table `district`
--
ALTER TABLE `district`
  MODIFY `district_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `stream`
--
ALTER TABLE `stream`
  MODIFY `stream_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `university`
--
ALTER TABLE `university`
  MODIFY `university_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
