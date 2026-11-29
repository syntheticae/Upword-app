import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";

const STUDY_REMINDER_ID = 3001;
export const SRS_REMINDER_ID = 3002;
export const AGENDA_ID_START = 1_400_000_000;
export const AGENDA_ID_END = 1_499_999_999;
let srsNotificationUpdate = Promise.resolve();
let agendaNotificationUpdate = Promise.resolve();

export function clearAgendaReminders(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return Promise.resolve();
  agendaNotificationUpdate = agendaNotificationUpdate.then(async () => {
    const isAgenda = ({ id }: { id: number }) => id >= AGENDA_ID_START && id <= AGENDA_ID_END;
    const [pending, delivered] = await Promise.allSettled([
      LocalNotifications.getPending(), LocalNotifications.getDeliveredNotifications(),
    ]);
    const notifications = pending.status === "fulfilled" ? pending.value.notifications.filter(isAgenda) : [];
    const ids = delivered.status === "fulfilled" ? delivered.value.notifications.filter(isAgenda).map(({ id }) => id) : [];
    await Promise.allSettled([
      notifications.length ? LocalNotifications.cancel({ notifications }) : Promise.resolve(),
      ids.length ? LocalNotifications.removeDeliveredNotificationsById({ ids }) : Promise.resolve(),
    ]);
  });
  return agendaNotificationUpdate;
}

function parseTimeHHMM(timeStr: string): { hour: number; minute: number } {
  const parts = (timeStr || "07:00").split(":");
  const parsedHour = Number.parseInt(parts[0], 10);
  const hour = Math.max(0, Math.min(23, Number.isNaN(parsedHour) ? 7 : parsedHour));
  const minute = Math.max(0, Math.min(59, parseInt(parts[1], 10) || 0));
  return { hour, minute };
}

export function syncSrsReviewNotification(
  dueCount: number,
  enabled: boolean,
  timeHHMM: string,
): Promise<void> {
  if (!Capacitor.isNativePlatform()) return Promise.resolve();
  srsNotificationUpdate = srsNotificationUpdate.then(async () => {
    await LocalNotifications.cancel({ notifications: [{ id: SRS_REMINDER_ID }] });
    if (!enabled || dueCount <= 0) {
      await LocalNotifications.removeDeliveredNotificationsById({ ids: [SRS_REMINDER_ID] });
      return;
    }
    const permission = await LocalNotifications.checkPermissions();
    if (permission.display !== "granted") return;

    const now = new Date();
    const at = new Date(now);
    const { hour, minute } = parseTimeHHMM(timeHHMM);
    at.setHours(hour, minute, 0, 0);
    if (at <= now) at.setDate(at.getDate() + 1);
    await LocalNotifications.schedule({
      notifications: [{
        id: SRS_REMINDER_ID,
        title: "Saatnya mengulang Vocabulary & Mistake Review",
        body: `Ada ${dueCount} item di Upword yang siap direview hari ini agar tidak lupa.`,
        schedule: { at, allowWhileIdle: true },
      }],
    });
  }).catch((error) => {
    console.warn("[Upword] Gagal memperbarui pengingat SRS:", error);
  });
  return srsNotificationUpdate;
}

export async function requestStudyNotificationPermission(): Promise<boolean> {
  if (!Capacitor.isNativePlatform()) return true;
  try {
    const status = await LocalNotifications.checkPermissions();
    if (status.display === "granted") return true;
    const req = await LocalNotifications.requestPermissions();
    return req.display === "granted";
  } catch {
    return false;
  }
}

export async function syncDailyStudyReminder(
  enabled: boolean,
  timeHHMM: string,
  englishGoal: string,
): Promise<boolean> {
  if (!Capacitor.isNativePlatform()) {
    return true;
  }

  try {
    await LocalNotifications.cancel({
      notifications: [{ id: STUDY_REMINDER_ID }],
    });

    if (!enabled) return true;

    const granted = await requestStudyNotificationPermission();
    if (!granted) return false;

    const { hour, minute } = parseTimeHHMM(timeHHMM);
    await LocalNotifications.schedule({
      notifications: [
        {
          id: STUDY_REMINDER_ID,
          title: `Waktunya latihan ${englishGoal}`,
          body: "Selesaikan satu sesi modul atau Oxford 3000 SRS hari ini untuk menjaga streak Upword.",
          schedule: {
            on: { hour, minute },
            allowWhileIdle: true,
          },
        },
      ],
    });
    return true;
  } catch (err) {
    console.warn("[Upword] Gagal menjadwalkan pengingat lokal:", err);
    return false;
  }
}
