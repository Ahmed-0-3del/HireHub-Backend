import { z } from "zod";

// Get My Notifications
export const getMyNotificationsValidation = {
    query: z.object({
        page: z.coerce.number().int().min(1).default(1),

        limit: z.coerce.number().int().min(1).max(100).default(10)
    })
};


// Mark Notification As Read
export const markNotificationAsReadValidation = {
    params: z.object({
        notificationId: z.string().uuid()
    })
};


// Delete Notification
export const deleteNotificationValidation = {
    params: z.object({
        notificationId: z.string().uuid()
    })
};