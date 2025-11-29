-- CreateTable
CREATE TABLE `users` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `username` VARCHAR(100) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(255) NULL,
    `avatar` VARCHAR(500) NULL,
    `language` VARCHAR(10) NOT NULL DEFAULT 'vi-VN',
    `timezone` VARCHAR(50) NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
    `last_login_at` DATETIME NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `users_email_key`(`email`),
    UNIQUE INDEX `users_username_key`(`username`),
    INDEX `users_email_idx`(`email`),
    INDEX `users_username_idx`(`username`),
    INDEX `users_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `user_preferences` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `voice_id` VARCHAR(50) NOT NULL DEFAULT 'female_01',
    `speech_speed` FLOAT NOT NULL DEFAULT 1.0,
    `mic_sensitivity` FLOAT NOT NULL DEFAULT 0.8,
    `wake_word` VARCHAR(100) NOT NULL DEFAULT 'hey assistant',
    `theme` VARCHAR(20) NOT NULL DEFAULT 'dark',
    `notification_enabled` BOOLEAN NOT NULL DEFAULT true,
    `auto_launch` BOOLEAN NOT NULL DEFAULT false,
    `privacy_mode` BOOLEAN NOT NULL DEFAULT false,
    `hotkey_activate` VARCHAR(50) NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `user_preferences_user_id_key`(`user_id`),
    INDEX `user_preferences_user_id_idx`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `conversations` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `session_id` VARCHAR(100) NOT NULL,
    `user_message` TEXT NOT NULL,
    `ai_response` TEXT NOT NULL,
    `input_type` VARCHAR(20) NOT NULL DEFAULT 'text',
    `audio_file_path` VARCHAR(500) NULL,
    `intent_name` VARCHAR(100) NULL,
    `confidence` FLOAT NULL,
    `entities` JSON NULL,
    `actions_taken` JSON NULL,
    `language` VARCHAR(10) NOT NULL DEFAULT 'vi',
    `sentiment` VARCHAR(20) NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `conversations_user_id_session_id_idx`(`user_id`, `session_id`),
    INDEX `conversations_intent_name_idx`(`intent_name`),
    INDEX `conversations_created_at_idx`(`created_at`),
    INDEX `conversations_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `user_contexts` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `current_app` VARCHAR(255) NULL,
    `current_location` VARCHAR(100) NULL,
    `work_mode` VARCHAR(50) NOT NULL DEFAULT 'normal',
    `active_windows` JSON NULL,
    `recent_files` JSON NULL,
    `ongoing_tasks` JSON NULL,
    `last_interaction` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `user_contexts_user_id_idx`(`user_id`),
    INDEX `user_contexts_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `events` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `title` VARCHAR(500) NOT NULL,
    `description` TEXT NULL,
    `start_time` DATETIME NOT NULL,
    `end_time` DATETIME NOT NULL,
    `location` VARCHAR(500) NULL,
    `attendees` JSON NULL,
    `reminder_time` JSON NULL,
    `status` VARCHAR(50) NOT NULL DEFAULT 'upcoming',
    `is_all_day` BOOLEAN NOT NULL DEFAULT false,
    `recurrence` VARCHAR(50) NULL,
    `event_created_by` VARCHAR(50) NOT NULL DEFAULT 'user',
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `events_user_id_start_time_idx`(`user_id`, `start_time`),
    INDEX `events_status_idx`(`status`),
    INDEX `events_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `reminders` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `title` VARCHAR(500) NOT NULL,
    `description` TEXT NULL,
    `reminder_time` DATETIME NOT NULL,
    `priority` VARCHAR(20) NOT NULL DEFAULT 'medium',
    `is_completed` BOOLEAN NOT NULL DEFAULT false,
    `completed_at` DATETIME NULL,
    `recurrence` VARCHAR(50) NULL,
    `tags` JSON NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `reminders_user_id_reminder_time_idx`(`user_id`, `reminder_time`),
    INDEX `reminders_is_completed_idx`(`is_completed`),
    INDEX `reminders_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `automations` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `is_enabled` BOOLEAN NOT NULL DEFAULT true,
    `trigger_type` VARCHAR(50) NOT NULL,
    `trigger_config` JSON NOT NULL,
    `actions` JSON NOT NULL,
    `conditions` JSON NULL,
    `execution_count` INTEGER NOT NULL DEFAULT 0,
    `last_executed_at` DATETIME NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `automations_user_id_is_enabled_idx`(`user_id`, `is_enabled`),
    INDEX `automations_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `automation_executions` (
    `id` CHAR(36) NOT NULL,
    `automation_id` CHAR(36) NOT NULL,
    `status` VARCHAR(50) NOT NULL,
    `executed_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `duration` INTEGER NULL,
    `error_message` TEXT NULL,
    `actions_executed` JSON NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `automation_executions_automation_id_executed_at_idx`(`automation_id`, `executed_at`),
    INDEX `automation_executions_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `knowledge_base` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `type` VARCHAR(50) NOT NULL,
    `title` VARCHAR(500) NOT NULL,
    `content` LONGTEXT NOT NULL,
    `summary` TEXT NULL,
    `tags` JSON NULL,
    `embedding` JSON NULL,
    `source` VARCHAR(1000) NULL,
    `language` VARCHAR(10) NOT NULL DEFAULT 'vi',
    `is_indexed` BOOLEAN NOT NULL DEFAULT false,
    `access_count` INTEGER NOT NULL DEFAULT 0,
    `last_accessed_at` DATETIME NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `knowledge_base_user_id_type_idx`(`user_id`, `type`),
    INDEX `knowledge_base_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    FULLTEXT INDEX `knowledge_base_title_content_idx`(`title`, `content`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `app_integrations` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `app_name` VARCHAR(100) NOT NULL,
    `status` VARCHAR(50) NOT NULL DEFAULT 'connected',
    `api_key` TEXT NULL,
    `refresh_token` TEXT NULL,
    `permissions` JSON NOT NULL,
    `shortcuts` JSON NULL,
    `usage_count` INTEGER NOT NULL DEFAULT 0,
    `last_used_at` DATETIME NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `app_integrations_user_id_app_name_idx`(`user_id`, `app_name`),
    INDEX `app_integrations_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `analytics` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `date` DATE NOT NULL,
    `total_interactions` INTEGER NOT NULL DEFAULT 0,
    `voice_commands` INTEGER NOT NULL DEFAULT 0,
    `text_commands` INTEGER NOT NULL DEFAULT 0,
    `success_rate` FLOAT NOT NULL DEFAULT 0,
    `avg_response_time` FLOAT NOT NULL DEFAULT 0,
    `most_used_features` JSON NULL,
    `error_count` INTEGER NOT NULL DEFAULT 0,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `analytics_user_id_date_idx`(`user_id`, `date`),
    INDEX `analytics_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    UNIQUE INDEX `analytics_user_id_date_key`(`user_id`, `date`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `system_logs` (
    `id` CHAR(36) NOT NULL,
    `level` VARCHAR(20) NOT NULL,
    `message` TEXT NOT NULL,
    `module` VARCHAR(100) NULL,
    `stack_trace` TEXT NULL,
    `metadata` JSON NULL,
    `user_id` CHAR(36) NULL,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `created_by` CHAR(36) NULL,
    `updated_at` TIMESTAMP(0) NOT NULL,
    `updated_by` CHAR(36) NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `is_deleted` BOOLEAN NOT NULL DEFAULT false,

    INDEX `system_logs_level_created_at_idx`(`level`, `created_at`),
    INDEX `system_logs_user_id_idx`(`user_id`),
    INDEX `system_logs_is_active_is_deleted_idx`(`is_active`, `is_deleted`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `user_preferences` ADD CONSTRAINT `user_preferences_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `conversations` ADD CONSTRAINT `conversations_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `conversations` ADD CONSTRAINT `conversations_created_by_fkey` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_contexts` ADD CONSTRAINT `user_contexts_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `events` ADD CONSTRAINT `events_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `events` ADD CONSTRAINT `events_created_by_fkey` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `reminders` ADD CONSTRAINT `reminders_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `reminders` ADD CONSTRAINT `reminders_created_by_fkey` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `automations` ADD CONSTRAINT `automations_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `automations` ADD CONSTRAINT `automations_created_by_fkey` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `automation_executions` ADD CONSTRAINT `automation_executions_automation_id_fkey` FOREIGN KEY (`automation_id`) REFERENCES `automations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `knowledge_base` ADD CONSTRAINT `knowledge_base_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `app_integrations` ADD CONSTRAINT `app_integrations_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
