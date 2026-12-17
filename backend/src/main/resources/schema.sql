-- ============================================================
-- AEMISS PLATFORM - MySQL Database Schema
-- Association des Etudiants MISS
-- Note: Hibernate ddl-auto=update will also manage the schema,
-- this script is provided for manual setup / documentation.
-- ============================================================

CREATE DATABASE IF NOT EXISTS aemiss_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aemiss_db;

-- ================= USERS =================
CREATE TABLE IF NOT EXISTS users (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name      VARCHAR(100)  NOT NULL,
    last_name       VARCHAR(100)  NOT NULL,
    email           VARCHAR(150)  NOT NULL UNIQUE,
    password        VARCHAR(255)  NOT NULL,
    role            ENUM('ADMIN','BUREAU_MEMBER','STUDENT_MEMBER','VISITOR') NOT NULL DEFAULT 'VISITOR',
    enabled         BOOLEAN       NOT NULL DEFAULT TRUE,
    reset_token     VARCHAR(255),
    reset_token_expiry DATETIME,
    created_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ================= MEMBERS =================
CREATE TABLE IF NOT EXISTS members (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_number  VARCHAR(50)   NOT NULL UNIQUE,
    level           VARCHAR(50),          -- L1, L2, L3, M1, M2
    specialization  VARCHAR(100),         -- Mathematics, Informatics, Statistics, Systems
    phone           VARCHAR(30),
    photo           VARCHAR(255),
    membership_status ENUM('PENDING','ACTIVE','EXPIRED','SUSPENDED') NOT NULL DEFAULT 'PENDING',
    join_date       DATE,
    user_id         BIGINT NOT NULL UNIQUE,
    CONSTRAINT fk_member_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ================= EVENTS =================
CREATE TABLE IF NOT EXISTS events (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(200)  NOT NULL,
    description     TEXT,
    location        VARCHAR(200),
    event_date      DATETIME      NOT NULL,
    image           VARCHAR(255),
    capacity        INT,
    created_by      BIGINT,
    created_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_event_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ================= EVENT REGISTRATIONS =================
CREATE TABLE IF NOT EXISTS event_registrations (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    member_id           BIGINT NOT NULL,
    event_id            BIGINT NOT NULL,
    registration_date   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    attended            BOOLEAN DEFAULT FALSE,
    CONSTRAINT fk_reg_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    CONSTRAINT fk_reg_event  FOREIGN KEY (event_id)  REFERENCES events(id)  ON DELETE CASCADE,
    CONSTRAINT uq_member_event UNIQUE (member_id, event_id)
) ENGINE=InnoDB;

-- ================= NEWS / ANNOUNCEMENTS =================
CREATE TABLE IF NOT EXISTS news (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(200) NOT NULL,
    content         TEXT NOT NULL,
    image           VARCHAR(255),
    category        VARCHAR(100), -- ANNOUNCEMENT, ARTICLE, PRESS
    created_by      BIGINT,
    created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_news_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ================= DOCUMENTS =================
CREATE TABLE IF NOT EXISTS documents (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(200) NOT NULL,
    file_url        VARCHAR(255) NOT NULL,
    category        VARCHAR(100), -- COURSE, ADMIN, EVENT, OTHER
    uploaded_by     BIGINT,
    upload_date     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_doc_uploader FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ================= GALLERY (Event albums / media) =================
CREATE TABLE IF NOT EXISTS gallery_media (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id        BIGINT,
    media_url       VARCHAR(255) NOT NULL,
    media_type      ENUM('PHOTO','VIDEO') NOT NULL DEFAULT 'PHOTO',
    caption         VARCHAR(255),
    uploaded_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_gallery_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ================= CONTACT MESSAGES =================
CREATE TABLE IF NOT EXISTS contact_messages (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(150) NOT NULL,
    email           VARCHAR(150) NOT NULL,
    subject         VARCHAR(200),
    message         TEXT NOT NULL,
    is_read         BOOLEAN DEFAULT FALSE,
    created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ================= PARTNERSHIPS (for home page stats) =================
CREATE TABLE IF NOT EXISTS partnerships (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(200) NOT NULL,
    logo            VARCHAR(255),
    website         VARCHAR(255),
    description     TEXT
) ENGINE=InnoDB;

-- Indexes for performance
CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_news_created ON news(created_at);
CREATE INDEX idx_members_status ON members(membership_status);
