import { Injectable } from '@nestjs/common';
import { ClerkClient, createClerkClient } from '@clerk/backend';

@Injectable()
export class ClerkService {
    clerk: ClerkClient;

    constructor() {
        this.clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY! });
    }

    async getUserById(userId: string) {
        try {
            const user = await this.clerk.users.getUser(userId);
            return {
                id: user.id,
                email: user.emailAddresses[0]?.emailAddress,
                firstName: user.firstName,
                lastName: user.lastName,
                imageUrl: user.imageUrl,
                createdAt: user.createdAt,
            };
        } catch (error) {
            console.error('Erro ao buscar usuário no Clerk:', error);
            throw error;
        }
    }
}
