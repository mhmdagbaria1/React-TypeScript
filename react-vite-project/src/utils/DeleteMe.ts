export interface DeleteMeOptions {
    confirmMessage: string
    setIsDeleting: (isDeleting: boolean) => void
    onDelete: () => Promise<void>
    onError: (error: unknown) => void
}

/**
 * Runs a confirmed deletion flow while managing loading state and error handling.
 */
export default async function DeleteMe({
    confirmMessage,
    setIsDeleting,
    onDelete,
    onError,
}: DeleteMeOptions): Promise<void> {
    if (!confirm(confirmMessage)) return

    try {
        setIsDeleting(true)
        await onDelete()
    } catch (e) {
        onError(e)
    } finally {
        setIsDeleting(false)
    }
}
