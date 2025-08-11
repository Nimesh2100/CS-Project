-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: ama
-- ------------------------------------------------------
-- Server version	8.0.34

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin`
--

DROP TABLE IF EXISTS `admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin` (
  `adminId` int NOT NULL,
  `user_name` varchar(45) DEFAULT NULL,
  `password` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`adminId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin`
--

LOCK TABLES `admin` WRITE;
/*!40000 ALTER TABLE `admin` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin_has_pest`
--

DROP TABLE IF EXISTS `admin_has_pest`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_has_pest` (
  `admin_adminId` int NOT NULL,
  `pest_idpest` int NOT NULL,
  PRIMARY KEY (`admin_adminId`,`pest_idpest`),
  KEY `fk_admin_has_pest_pest1_idx` (`pest_idpest`),
  KEY `fk_admin_has_pest_admin1_idx` (`admin_adminId`),
  CONSTRAINT `fk_admin_has_pest_admin1` FOREIGN KEY (`admin_adminId`) REFERENCES `admin` (`adminId`),
  CONSTRAINT `fk_admin_has_pest_pest1` FOREIGN KEY (`pest_idpest`) REFERENCES `pest` (`idpest`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_has_pest`
--

LOCK TABLES `admin_has_pest` WRITE;
/*!40000 ALTER TABLE `admin_has_pest` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin_has_pest` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin_has_user`
--

DROP TABLE IF EXISTS `admin_has_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_has_user` (
  `admin_adminId` int NOT NULL,
  `user_UserID` int NOT NULL,
  PRIMARY KEY (`admin_adminId`,`user_UserID`),
  KEY `fk_admin_has_user_user1_idx` (`user_UserID`),
  KEY `fk_admin_has_user_admin1_idx` (`admin_adminId`),
  CONSTRAINT `fk_admin_has_user_admin1` FOREIGN KEY (`admin_adminId`) REFERENCES `admin` (`adminId`),
  CONSTRAINT `fk_admin_has_user_user1` FOREIGN KEY (`user_UserID`) REFERENCES `user` (`UserID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_has_user`
--

LOCK TABLES `admin_has_user` WRITE;
/*!40000 ALTER TABLE `admin_has_user` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin_has_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disease`
--

DROP TABLE IF EXISTS `disease`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `disease` (
  `iddisease` int NOT NULL,
  `symptoms` varchar(255) DEFAULT NULL,
  `disease_name` varchar(255) DEFAULT NULL,
  `disease_pic` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`iddisease`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disease`
--

LOCK TABLES `disease` WRITE;
/*!40000 ALTER TABLE `disease` DISABLE KEYS */;
/*!40000 ALTER TABLE `disease` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disease_control_method`
--

DROP TABLE IF EXISTS `disease_control_method`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `disease_control_method` (
  `iddisease_control` int NOT NULL,
  `biological_method` varchar(45) DEFAULT NULL,
  `mechanical_method` varchar(45) DEFAULT NULL,
  `chemical_method` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`iddisease_control`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disease_control_method`
--

LOCK TABLES `disease_control_method` WRITE;
/*!40000 ALTER TABLE `disease_control_method` DISABLE KEYS */;
/*!40000 ALTER TABLE `disease_control_method` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disease_has_admin`
--

DROP TABLE IF EXISTS `disease_has_admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `disease_has_admin` (
  `disease_iddisease` int NOT NULL,
  `admin_adminId` int NOT NULL,
  PRIMARY KEY (`disease_iddisease`,`admin_adminId`),
  KEY `fk_disease_has_admin_admin1_idx` (`admin_adminId`),
  KEY `fk_disease_has_admin_disease1_idx` (`disease_iddisease`),
  CONSTRAINT `fk_disease_has_admin_admin1` FOREIGN KEY (`admin_adminId`) REFERENCES `admin` (`adminId`),
  CONSTRAINT `fk_disease_has_admin_disease1` FOREIGN KEY (`disease_iddisease`) REFERENCES `disease` (`iddisease`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disease_has_admin`
--

LOCK TABLES `disease_has_admin` WRITE;
/*!40000 ALTER TABLE `disease_has_admin` DISABLE KEYS */;
/*!40000 ALTER TABLE `disease_has_admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disease_has_disease_control_method`
--

DROP TABLE IF EXISTS `disease_has_disease_control_method`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `disease_has_disease_control_method` (
  `disease_iddisease` int NOT NULL,
  `disease_control_method_iddisease_control` int NOT NULL,
  PRIMARY KEY (`disease_iddisease`,`disease_control_method_iddisease_control`),
  KEY `fk_disease_has_disease_control_method_disease_control_metho_idx` (`disease_control_method_iddisease_control`),
  KEY `fk_disease_has_disease_control_method_disease1_idx` (`disease_iddisease`),
  CONSTRAINT `fk_disease_has_disease_control_method_disease1` FOREIGN KEY (`disease_iddisease`) REFERENCES `disease` (`iddisease`),
  CONSTRAINT `fk_disease_has_disease_control_method_disease_control_method1` FOREIGN KEY (`disease_control_method_iddisease_control`) REFERENCES `disease_control_method` (`iddisease_control`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disease_has_disease_control_method`
--

LOCK TABLES `disease_has_disease_control_method` WRITE;
/*!40000 ALTER TABLE `disease_has_disease_control_method` DISABLE KEYS */;
/*!40000 ALTER TABLE `disease_has_disease_control_method` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `farm`
--

DROP TABLE IF EXISTS `farm`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `farm` (
  `idfarm` int NOT NULL AUTO_INCREMENT,
  `farm_name` varchar(45) DEFAULT NULL,
  `start_date` varchar(45) DEFAULT NULL,
  `area` varchar(45) DEFAULT NULL,
  `user_UserID` int NOT NULL,
  `location_idlocation` int NOT NULL,
  `tea_variety_idtea_variety` int NOT NULL,
  PRIMARY KEY (`idfarm`,`user_UserID`,`location_idlocation`,`tea_variety_idtea_variety`),
  KEY `fk_farm_user1_idx` (`user_UserID`),
  KEY `fk_farm_location1_idx` (`location_idlocation`),
  KEY `fk_farm_tea_variety1_idx` (`tea_variety_idtea_variety`),
  CONSTRAINT `fk_farm_location1` FOREIGN KEY (`location_idlocation`) REFERENCES `location` (`idlocation`),
  CONSTRAINT `fk_farm_tea_variety1` FOREIGN KEY (`tea_variety_idtea_variety`) REFERENCES `tea_variety` (`idtea_variety`),
  CONSTRAINT `fk_farm_user1` FOREIGN KEY (`user_UserID`) REFERENCES `user` (`UserID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `farm`
--

LOCK TABLES `farm` WRITE;
/*!40000 ALTER TABLE `farm` DISABLE KEYS */;
/*!40000 ALTER TABLE `farm` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `location`
--

DROP TABLE IF EXISTS `location`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `location` (
  `idlocation` int NOT NULL,
  `province` varchar(45) DEFAULT NULL,
  `distric` varchar(45) DEFAULT NULL,
  `ds_divition` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`idlocation`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `location`
--

LOCK TABLES `location` WRITE;
/*!40000 ALTER TABLE `location` DISABLE KEYS */;
INSERT INTO `location` VALUES (1,'Sabaragamuwa','Kegalle','Aranayaka'),(2,'Sabaragamuwa','Kegalle','Bulathkohupitiya'),(3,'Sabaragamuwa','Kegalle','Dehiovita'),(4,'Sabaragamuwa','Kegalle','Deraniyagala'),(5,'Sabaragamuwa','Kegalle','Galigamuwa'),(6,'Sabaragamuwa','Kegalle','Kegalle'),(7,'Sabaragamuwa','Kegalle','Mawanella'),(8,'Sabaragamuwa','Kegalle','Rambukkana'),(9,'Sabaragamuwa','Kegalle','Ruwanwella'),(10,'Sabaragamuwa','Kegalle','Warakapola'),(11,'Sabaragamuwa','Kegalle','Yatiyanthota'),(12,'Sabaragamuwa','Rathnapura','Ayagama'),(13,'Sabaragamuwa','Rathnapura','Balangoda'),(14,'Sabaragamuwa','Rathnapura','Eheliyagoda'),(15,'Sabaragamuwa','Rathnapura','Elapatha'),(16,'Sabaragamuwa','Rathnapura','Empilipitiya'),(17,'Sabaragamuwa','Rathnapura','Godakawela'),(18,'Sabaragamuwa','Rathnapura','Imbulpe'),(19,'Sabaragamuwa','Rathnapura','Kahawatta'),(20,'Sabaragamuwa','Rathnapura','Kalawana'),(21,'Sabaragamuwa','Rathnapura','Kiriella'),(22,'Sabaragamuwa','Rathnapura','Kolonna'),(23,'Sabaragamuwa','Rathnapura','Kuruwita'),(24,'Sabaragamuwa','Rathnapura','Nivithigala'),(25,'Sabaragamuwa','Rathnapura','Opanayaka'),(26,'Sabaragamuwa','Rathnapura','Pelmadulla'),(27,'Sabaragamuwa','Rathnapura','Ratnapura'),(28,'Sabaragamuwa','Rathnapura','Weligepola'),(29,'Southern','Galle','Akmeemana'),(30,'Southern','Galle','Ambalangoda'),(31,'Southern','Galle','Baddegama'),(32,'Southern','Galle','Balapitiya'),(33,'Southern','Galle','Benthota'),(34,'Southern','Galle','Bope-Poddala'),(35,'Southern','Galle','Elpitiya'),(36,'Southern','Galle','Galle'),(37,'Southern','Galle','Gonapinuwala'),(38,'Southern','Galle','Habaraduwa'),(39,'Southern','Galle','Hikkaduwa'),(40,'Southern','Galle','Imaduwa'),(41,'Southern','Galle','Karandeniya'),(42,'Southern','Galle','Nagoda'),(43,'Southern','Galle','Neluwa'),(44,'Southern','Galle','Niyagama'),(45,'Southern','Galle','Thawalama'),(46,'Southern','Galle','Welivitiya-Divithura'),(47,'Southern','Galle','Yakkalamulla'),(48,'Southern','Hambantota','Ambalantota'),(49,'Southern','Hambantota','Angunukolapalassa'),(50,'Southern','Hambantota','Beliatta'),(51,'Southern','Hambantota','Hambantota'),(52,'Southern','Hambantota','Katuwana'),(53,'Southern','Hambantota','Okewela'),(54,'Southern','Hambantota','Lunugamwehera'),(55,'Southern','Hambantota','Sooriyawewa'),(56,'Southern','Hambantota','Tangalle'),(57,'Southern','Hambantota','Thissamaharama'),(58,'Southern','Hambantota','Walasmulla'),(59,'Southern','Hambantota','Weeraketiya'),(60,'Southern','Matara','Akuressa'),(61,'Southern','Matara','Athuraliya'),(62,'Southern','Matara','Devinuwara'),(63,'Southern','Matara','Dickwella'),(64,'Southern','Matara','Hakmana'),(65,'Southern','Matara','Kamburupitiya'),(66,'Southern','Matara','Kirinda Puhuwella'),(67,'Southern','Matara','Kotapola'),(68,'Southern','Matara','Malimbada'),(69,'Southern','Matara','Matara'),(70,'Southern','Matara','Malatiyana'),(71,'Southern','Matara','Pasgoda'),(72,'Southern','Matara','Pitabedda'),(73,'Southern','Matara','Thihagoda'),(74,'Southern','Matara','Weligama'),(75,'Southern','Matara','Welipitiya'),(76,'Centrel','Kandy','Akurana'),(77,'Centrel','Kandy','Delthota'),(78,'Centrel','Kandy','Doluwa'),(79,'Centrel','Kandy','Gangawata Korale'),(80,'Centrel','Kandy','Ganga Ihala Korale'),(81,'Centrel','Kandy','Harispattuwa'),(82,'Centrel','Kandy','Hatharaliyadda'),(83,'Centrel','Kandy','Kundasale'),(84,'Centrel','Kandy','Medadumbara'),(85,'Centrel','Kandy','Minipe'),(86,'Centrel','Kandy','Panvila'),(87,'Centrel','Kandy','Pasbage Korale'),(88,'Centrel','Kandy','Pathadumbara'),(89,'Centrel','Kandy','Pathahewaheta'),(90,'Centrel','Kandy','Poojapitiya'),(91,'Centrel','Kandy','Thumpane'),(92,'Centrel','Kandy','Udadumbara'),(93,'Centrel','Kandy','Udapalatha'),(94,'Centrel','Kandy','Udunuwara'),(95,'Centrel','Kandy','Yatinuwara'),(97,'Centrel','Nuwara Eliya','Hanguranketha'),(98,'Centrel','Nuwara Eliya','Kothmale'),(99,'Centrel','Nuwara Eliya','Nuwara Eliya'),(100,'Centrel','Nuwara Eliya','Walapane'),(101,'Centrel','Nuwara Eliya','Norwad'),(102,'Centrel','Nuwara Eliya','Kothmale West'),(103,'Centrel','Nuwara Eliya','Nildandahinna'),(104,'Centrel','Nuwara Eliya','Talawakelle'),(105,'Centrel','Nuwara Eliya','Maturata'),(106,'Centrel','Mathale','Ambanganga Korale'),(107,'Centrel','Mathale','Dambulla'),(108,'Centrel','Mathale','Galewela'),(109,'Centrel','Mathale','Laggala'),(110,'Centrel','Mathale','Matale'),(111,'Centrel','Mathale','Naula'),(112,'Centrel','Mathale','Pallepola'),(113,'Centrel','Mathale','Rattota'),(114,'Centrel','Mathale','Ukuwela'),(115,'Centrel','Mathale','Wilgamuwa'),(116,'Centrel','Mathale','Yatawatta'),(117,'Eastern','Ampara','No info'),(118,'Eastern','Batticaloa','No info'),(119,'Eastern','Trincomalee','No info'),(120,'North_Central','Anuradhapura','No info'),(121,'North_Central','Polonnaruwa','No info'),(122,'North_Western','Kurunegala','No info'),(123,'North_Western','Puttalama','No info'),(124,'Northern','Jaffna','No info'),(125,'Northern','Kilinochchi','No info'),(126,'Northern','Mannar','No info'),(127,'Northern','Mullaitivu','No info'),(128,'Northern','Vavuniya','No info'),(129,'Western','Colombo','No info'),(130,'Western','Gampaha','No info'),(131,'Western','Kaluthara','Agalawatta'),(132,'Western','Kaluthara','Beruwala'),(133,'Western','Kaluthara','Horana'),(134,'Uva','Badulla','Badulla'),(135,'Uva','Badulla','Hali-Ela'),(136,'Uva','Badulla','Ella'),(137,'Uva','Badulla','Haputhale'),(138,'Uva','Badulla','Welimada'),(139,'Uva','Monaragala','No info');
/*!40000 ALTER TABLE `location` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `location_has_tea_variety`
--

DROP TABLE IF EXISTS `location_has_tea_variety`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `location_has_tea_variety` (
  `location_idlocation` int NOT NULL,
  `tea_variety_idtea_variety` int NOT NULL,
  KEY `fk_location_has_tea_variety_tea_variety1_idx` (`tea_variety_idtea_variety`),
  KEY `fk_location_has_tea_variety_location1_idx` (`location_idlocation`),
  CONSTRAINT `fk_location_has_tea_variety` FOREIGN KEY (`tea_variety_idtea_variety`) REFERENCES `tea_variety` (`idtea_variety`),
  CONSTRAINT `fk_location_has_tea_variety_location1` FOREIGN KEY (`location_idlocation`) REFERENCES `location` (`idlocation`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `location_has_tea_variety`
--

LOCK TABLES `location_has_tea_variety` WRITE;
/*!40000 ALTER TABLE `location_has_tea_variety` DISABLE KEYS */;
INSERT INTO `location_has_tea_variety` VALUES (13,1),(13,4),(14,1),(15,1),(16,1),(20,1),(22,1),(22,4),(23,1),(26,1),(27,1),(27,4),(28,1),(29,4),(30,1),(31,1),(35,4),(42,1),(60,1),(60,4),(62,1),(74,1),(74,4),(79,2),(81,2),(83,2),(94,2),(95,2),(97,2),(98,2),(99,3),(99,5),(100,3),(100,5),(110,2),(113,2),(114,2),(131,1),(132,1),(134,3),(134,5),(135,3),(136,3),(136,5),(137,3),(137,5),(138,3);
/*!40000 ALTER TABLE `location_has_tea_variety` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pest`
--

DROP TABLE IF EXISTS `pest`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pest` (
  `idpest` int NOT NULL,
  `symptoms` varchar(255) DEFAULT NULL,
  `pest_name` varchar(255) DEFAULT NULL,
  `pest_pic` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`idpest`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pest`
--

LOCK TABLES `pest` WRITE;
/*!40000 ALTER TABLE `pest` DISABLE KEYS */;
/*!40000 ALTER TABLE `pest` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pest_control_method`
--

DROP TABLE IF EXISTS `pest_control_method`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pest_control_method` (
  `idpest_control` int NOT NULL,
  `chemical_method` varchar(45) DEFAULT NULL,
  `biological_method` varchar(45) DEFAULT NULL,
  `mechanical_method` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`idpest_control`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pest_control_method`
--

LOCK TABLES `pest_control_method` WRITE;
/*!40000 ALTER TABLE `pest_control_method` DISABLE KEYS */;
/*!40000 ALTER TABLE `pest_control_method` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pest_has_pest_control_method`
--

DROP TABLE IF EXISTS `pest_has_pest_control_method`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pest_has_pest_control_method` (
  `pest_idpest` int NOT NULL,
  `pest_control_method_idpest_control` int NOT NULL,
  PRIMARY KEY (`pest_idpest`,`pest_control_method_idpest_control`),
  KEY `fk_pest_has_pest_control_method_pest_control_method1_idx` (`pest_control_method_idpest_control`),
  KEY `fk_pest_has_pest_control_method_pest1_idx` (`pest_idpest`),
  CONSTRAINT `fk_pest_has_pest_control_method_pest1` FOREIGN KEY (`pest_idpest`) REFERENCES `pest` (`idpest`),
  CONSTRAINT `fk_pest_has_pest_control_method_pest_control_method1` FOREIGN KEY (`pest_control_method_idpest_control`) REFERENCES `pest_control_method` (`idpest_control`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pest_has_pest_control_method`
--

LOCK TABLES `pest_has_pest_control_method` WRITE;
/*!40000 ALTER TABLE `pest_has_pest_control_method` DISABLE KEYS */;
/*!40000 ALTER TABLE `pest_has_pest_control_method` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tea_variety`
--

DROP TABLE IF EXISTS `tea_variety`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tea_variety` (
  `idtea_variety` int NOT NULL AUTO_INCREMENT,
  `tea_variety_name` varchar(45) DEFAULT NULL,
  `water_managment` varchar(255) DEFAULT NULL,
  `fertilizer` varchar(255) DEFAULT NULL,
  `wind` varchar(255) DEFAULT NULL,
  `plucking` varchar(255) DEFAULT NULL,
  `temperature_range` varchar(255) DEFAULT NULL,
  `rainfall_range` varchar(255) DEFAULT NULL,
  `formative_purning` varchar(255) DEFAULT NULL,
  `planting` varchar(255) DEFAULT NULL,
  `tea_variety_pic` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`idtea_variety`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tea_variety`
--

LOCK TABLES `tea_variety` WRITE;
/*!40000 ALTER TABLE `tea_variety` DISABLE KEYS */;
INSERT INTO `tea_variety` VALUES (1,'TRI 2023 Tea Clone','Relies on rainfall (2000-3500 mm/year); Supplemental drip irrigation in dry spells (5-10 L/plant/week); Mulching; Contour drains','Nursery-NPK 28:10:10, weekly sprays, ~10-15 g/plant  Adult-NPK 10:10:10, 100-150 g/plant/year, split 2-3 times (Jun-Jul, Nov-Dec); Dolomite for pH; Compost/mulch annually','No info','Two leaves and bud, every 7-10 days (Year 3-50)','24-30°C','2000-3500 mm/year, well-distributed','At 45 cm, 12-14 months post-planting (Year 2)','Monsoon onset, 1.2m x 0.75m spacing (Year 1, May-Jun/Oct-Nov)',NULL),(2,'TRI 2043 Tea Clone','Rain-fed (2000-3000 mm/year); Drip irrigation in dry spells (5-10 L/plant/week); Mulching; Contour bunds','Nursery-NPK 28:10:10, weekly sprays, ~10-15 g/plant  Adult-NPK 10:10:10, 120-160 g/plant/year, split 2-3 times; Dolomite if acidic; Compost/mulch annually','No info','Every 7-10 days (Year 3-50)','18-27°C','2000-3000 mm/year','At 45 cm, 12-14 months (Year 2)','Monsoon onset, 1.2m x 0.75m spacing (Year 1, May-Jun/Oct-Nov)',NULL),(3,'TRI 2042 Tea Clone','Rain-fed; Mist irrigation in dry spells; Mulching; Drainage channels','Nursery-NPK 28:10:10, weekly sprays, ~8-12 g/plant  Adult-NPK 5:10:10, 80-120 g/plant/year, split 2-3 times; Dolomite/gypsum; Compost/mulch','No info','Every 7-10 days (Year 3-50)','14-22°C','2000-3000 mm/year','At 40-45 cm, ~1 year (Year 2)','Monsoon onset, 1.2m x 0.75m spacing (Year 1, May-Jun/Oct-Nov)',NULL),(4,'Camellia sinensis var. assamica','Rain-fed (2500-3000 mm/year); Drip irrigation in dry spells; Mulching; Contour planting','Nursery-NPK 28:10:10, weekly sprays, ~10-15 g/plant  Adult-NPK 10:10:10 or 15:9:12, 110 g/plant/year, split 2-3 times; Compost/mulch; Dolomite','Windbreaks used','Every 7-14 days (Year 3-50)','18-25°C','2500-3000 mm/year','1.5 years (Year 2)','Rainy season, 1.2m x 0.75m (Year 1, May-Jun/Oct-Nov)',NULL),(5,'Camellia sinensis var. sinensis','Frequent light irrigation in dry spells; Heavy mulching; Drainage channels; Shallow roots sensitive to drought','Nursery-NPK 28:10:10, every 10-14 days, ~8-12 g/plant  Adult-NPK 5:15:5, 227 g/plant every 2 months (~680 g/year); Dolomite if pH <4.5; Compost/mulch','Wind protection for shallow roots','Every 10-20 days (Year 3-50)','12-20°C','1500-2500 mm/year','Light, at 1 year (Year 2)','Early rainy season, 1.2m x 0.75m (Year 1, May-Jun/Oct-Nov)',NULL);
/*!40000 ALTER TABLE `tea_variety` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `UserID` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(45) DEFAULT NULL,
  `Email` varchar(45) DEFAULT NULL,
  `Password` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`UserID`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (4,'menuja','m@gmail.com','$2b$10$nxTHjExfDYarQ3JD39VUFuG5ko2TpYJ47.4b7.8TjVNSHyVPHWf7q');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-08-11 18:00:42
