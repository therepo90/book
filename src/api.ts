export interface ApiService {
  getNextSentences(): Promise<string[]>;
  joinQueue(): Promise<{ token: string; position: number; isMyTurn: boolean; expiresAt?: number; queueLength: number }>;
  getQueueStatus(token: string): Promise<{ status: string; position?: number; expiresAt?: number; isMyTurn?: boolean; queueLength: number }>;
  addSentence(sentence: string, token: string): Promise<void>;
  getStory(): Promise<string>;
}
export const apiServiceKey = Symbol('ApiService');
export class DefaultApiService implements ApiService {
  private baseUrl = 'http://localhost:3000'; // Assuming zuckduck-api runs on port 3000

  async getNextSentences(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/book/sentences`);
      if (!response.ok) {
        throw new Error('API request failed');
      }
      return response.json(); // Zwracamy bezpośrednio wynik parsowania JSON
    } catch (error) {
      console.error("Fetch error: ", error);
      return [];
    }
  }

  async joinQueue(): Promise<{ token: string; position: number; isMyTurn: boolean; expiresAt?: number; queueLength: number }> {
    const response = await fetch(`${this.baseUrl}/api/book/queue`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error('Failed to join queue');
    }
    return response.json();
  }

  async getQueueStatus(token: string): Promise<{ status: string; position?: number; expiresAt?: number; isMyTurn?: boolean; queueLength: number }> {
    const response = await fetch(`${this.baseUrl}/api/book/queue/status`, {
      headers: {
        'x-queue-token': token,
      },
    });
    if (!response.ok) {
      throw new Error('Failed to get queue status');
    }
    return response.json();
  }

  async addSentence(sentence: string, token: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/api/book/sentences`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-queue-token': token,
      },
      body: JSON.stringify({ sentence }),
    });
    if (!response.ok) {
      throw new Error('Failed to add sentence');
    }
  }

  async getStory(): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/api/book/story`);
      if (!response.ok) {
        throw new Error('Failed to fetch story');
      }
      return response.text(); // Assuming the backend returns plain text markdown
    } catch (error) {
      console.error("Fetch story error: ", error);
      return "";
    }
  }
}
