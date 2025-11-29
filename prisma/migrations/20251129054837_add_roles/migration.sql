/*
  Warnings:

  - You are about to alter the column `last_used_at` on the `app_integrations` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `last_executed_at` on the `automations` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `start_time` on the `events` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `end_time` on the `events` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `last_accessed_at` on the `knowledge_base` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `reminder_time` on the `reminders` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `completed_at` on the `reminders` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - You are about to alter the column `last_login_at` on the `users` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.

*/
-- AlterTable
ALTER TABLE `app_integrations` MODIFY `last_used_at` DATETIME NULL;

-- AlterTable
ALTER TABLE `automations` MODIFY `last_executed_at` DATETIME NULL;

-- AlterTable
ALTER TABLE `events` MODIFY `start_time` DATETIME NOT NULL,
    MODIFY `end_time` DATETIME NOT NULL;

-- AlterTable
ALTER TABLE `knowledge_base` MODIFY `last_accessed_at` DATETIME NULL;

-- AlterTable
ALTER TABLE `reminders` MODIFY `reminder_time` DATETIME NOT NULL,
    MODIFY `completed_at` DATETIME NULL;

-- AlterTable
ALTER TABLE `users` MODIFY `last_login_at` DATETIME NULL;
