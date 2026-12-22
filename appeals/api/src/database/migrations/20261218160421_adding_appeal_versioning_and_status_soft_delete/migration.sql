BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[Appeal] ADD [currentVersion] INT NOT NULL CONSTRAINT [Appeal_currentVersion_df] DEFAULT 1;

-- AlterTable
ALTER TABLE [dbo].[AppealStatus] ADD [isDeleted] BIT NOT NULL CONSTRAINT [AppealStatus_isDeleted_df] DEFAULT 0;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
