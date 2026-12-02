import { FEEDBACK_PREFIX } from "./feedback";
import type { Assignment } from "./types";

// The gateway records sensor checks on an assignment as history notes with
// this prefix (see confirmation.js in the backend).
export const SENSOR_PREFIX = "__sensor__:";

export type SensorNote = { event: "CONFIRMED" | "FLAGGED"; fillLevel?: number };

export function parseSensorNote(note: string | null | undefined): SensorNote | null {
  if (!note || !note.startsWith(SENSOR_PREFIX)) return null;

  try {
    const parsed = JSON.parse(note.slice(SENSOR_PREFIX.length)) as Partial<SensorNote>;

    if (parsed.event === "CONFIRMED" || parsed.event === "FLAGGED") {
      return { event: parsed.event, fillLevel: parsed.fillLevel };
    }
  } catch {
    // Malformed marker: ignore.
  }

  return null;
}

/** True for notes written by the system rather than typed by a person. */
export function isSystemNote(note: string | null | undefined) {
  return Boolean(
    note && (note.startsWith(SENSOR_PREFIX) || note.startsWith(FEEDBACK_PREFIX)),
  );
}

export type SensorVerification = "VERIFIED" | "UNCONFIRMED" | "AWAITING_SENSOR";

/** Has the bin's sensor confirmed this completed collection? */
export function sensorVerification(assignment: Assignment): SensorVerification | null {
  if (assignment.status !== "COMPLETED") return null;

  const events = assignment.statusHistory
    .map((entry) => parseSensorNote(entry.note)?.event)
    .filter(Boolean);

  if (events.includes("CONFIRMED")) return "VERIFIED";
  if (events.includes("FLAGGED")) return "UNCONFIRMED";
  return "AWAITING_SENSOR";
}
