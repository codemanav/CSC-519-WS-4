CREATE TABLE IF NOT EXISTS `message`(
    `message_id` INTEGER PRIMARY KEY AUTO_INCREMENT,
    `content` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO `message` (`message_id`, `content`) VALUES
(1, 'Hello CSC-519 World! From a Database!')
