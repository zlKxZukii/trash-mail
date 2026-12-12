export interface StoredMail {
    id: string;
    inbox: string;
    from: string;
    subject: string;
    text: string;
    html: string | null;
    receivedAt: number;
    expiresAt: number;
}

export type NewMailInput = Omit<StoredMail, "id" | "inbox" | "receivedAt" | "expiresAt"> & {
    inbox: string;
    ttlMs?: number;
};