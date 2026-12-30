
import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { validate } from "../../middlewares/validate.js";

import {
    getMyNotificationsValidation,
    markNotificationAsReadValidation,
    deleteNotificationValidation
} from "./notification.validation.js";

import {
    getMyNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
} from "./notification.controller.js";

const notificationsRoutes = express.Router();

// Get My Notifications
notificationsRoutes.get(
    "/",
    authenticate,
    validate(getMyNotificationsValidation),
    getMyNotifications
);

// Mark All As Read
notificationsRoutes.patch(
    "/read-all",
    authenticate,
    markAllNotificationsAsRead
);

// Mark One Notification As Read
notificationsRoutes.patch(
    "/:notificationId/read",
    authenticate,
    validate(markNotificationAsReadValidation),
    markNotificationAsRead
);

// Delete Notification
notificationsRoutes.delete(
    "/:notificationId",
    authenticate,
    validate(deleteNotificationValidation),
    deleteNotification
);

export default notificationsRoutes;