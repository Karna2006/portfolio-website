CREATE TABLE `portfolio_photos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`photoType` varchar(50) NOT NULL,
	`projectIndex` int,
	`imageUrl` longtext NOT NULL,
	`fileName` varchar(255),
	`mimeType` varchar(50) DEFAULT 'image/jpeg',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolio_photos_id` PRIMARY KEY(`id`)
);
