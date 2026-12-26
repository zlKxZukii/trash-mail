export interface StoredMail {
    id: string;
    inbox: {
        name: string;
        address: string;
    };
    from: {
        name: string;
        address: string;
    };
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
//# sourceMappingURL=mail.d.ts.map