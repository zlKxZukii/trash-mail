import crypto from "node:crypto"
import type { NewMailInput, StoredMail } from "../types/mail.js";

const DEFAULT_TTL_MS = 60 * 60 * 1000; // 60 Minuten
const CLEANUP_INTERVAL_MS = 60 * 1000; // Alle 60 Sekunden aufräumen



export class MailStoreService {
  // Key: normalisierte Inbox-Adresse -> Liste der E-Mails dieser Inbox
  private inboxes = new Map<string, StoredMail[]>();
  private cleanupTimer: NodeJS.Timeout | null = null;

  constructor(cleanupIntervalMs = CLEANUP_INTERVAL_MS) {
    this.startAutoCleanup(cleanupIntervalMs);
  }

  private normalizeInbox(address: string): string {
    return address.toLowerCase().trim();
  }

  // Neue E-Mail in der passenden Inbox speichern
  public saveEmail(input: NewMailInput): StoredMail {
    const inbox = this.normalizeInbox(input.inbox);
    console.log(inbox)
    const now = Date.now();
    const ttl = input.ttlMs ?? DEFAULT_TTL_MS;

    const email: StoredMail = {
      id: crypto.randomUUID(),
      inbox,
      from: input.from,
      subject: input.subject,
      text: input.text,
      html: input.html,
      receivedAt: now,
      expiresAt: now + ttl,
    };

    const current = this.inboxes.get(inbox) ?? [];
    current.unshift(email); // Neueste Mail zuerst
    this.inboxes.set(inbox, current);

    return email;
  }

  // Alle noch gültigen E-Mails einer bestimmten Inbox abrufen
  public getEmailsByInbox(address: string): StoredMail[] {
    const inbox = this.normalizeInbox(address);
    const now = Date.now();

    const list = this.inboxes.get(inbox);
    if (!list) return [];

    const validEmails = list.filter((mail) => mail.expiresAt > now);

    if (validEmails.length === 0) {
      this.inboxes.delete(inbox);
    } else if (validEmails.length !== list.length) {
      this.inboxes.set(inbox, validEmails);
    }

    return validEmails;
  }

  // Einzelne E-Mail einer Inbox löschen
  public deleteEmail(address: string, emailId: string): boolean {
    const inbox = this.normalizeInbox(address);
    const list = this.inboxes.get(inbox);
    if (!list) return false;

    const filtered = list.filter((mail) => mail.id !== emailId);
    if (filtered.length === list.length) return false;

    if (filtered.length === 0) {
      this.inboxes.delete(inbox);
    } else {
      this.inboxes.set(inbox, filtered);
    }

    return true;
  }

  // Alle abgelaufenen E-Mails und leere Inboxen entfernen
  public cleanupExpired(now = Date.now()): number {
    let removedCount = 0;

    for (const [inbox, list] of this.inboxes.entries()) {
      const valid = list.filter((mail) => mail.expiresAt > now);
      removedCount += list.length - valid.length;

      if (valid.length === 0) {
        this.inboxes.delete(inbox);
      } else if (valid.length !== list.length) {
        this.inboxes.set(inbox, valid);
      }
    }

    return removedCount;
  }

  private startAutoCleanup(intervalMs: number): void {
    this.cleanupTimer = setInterval(() => {
      this.cleanupExpired();
    }, intervalMs);

    // Verhindert, dass der Timer den Node-Prozess beim Beenden blockiert
    this.cleanupTimer.unref();
  }

  public stopAutoCleanup(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = null;
    }
  }
}

// Singleton-Instanz für das Backend
export const mailStore = new MailStoreService();