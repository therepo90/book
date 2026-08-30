export interface ApiService {
  getNextSentences(): Promise<string[]>;
  joinQueue(): Promise<{ token: string; position: number; isMyTurn: boolean; expiresAt?: number; queueLength: number }>;
  getQueueStatus(token?: string): Promise<{ lastStoryTimestampChange: number, status: string; position?: number; expiresAt?: number; isMyTurn?: boolean; queueLength: number }>;
  addSentence(sentence: string, token: string): Promise<string>;
  getStory(): Promise<{content:string;lastStoryTimestampChange:number; sentencesAddedSinceStart:Array<{sentence:string,timestamp:number}>}>;
}
export const apiServiceKey = Symbol('ApiService');
export class DefaultApiService implements ApiService {
  private baseUrl = import.meta.env.PUBLIC_BASE_URL || 'http://localhost:3000';

  constructor() {
  }
  async getNextSentences(): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/book/sentences`);
      if (!response.ok) {
        throw new Error('API request failed');
      }
      return response.json(); // Return JSON parsing result directly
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

  async getQueueStatus(token?: string): Promise<{ lastStoryTimestampChange: number, status: string; position?: number; expiresAt?: number; isMyTurn?: boolean; queueLength: number }> {
    const response = await fetch(`${this.baseUrl}/api/book/queue/status`, {
      headers: {
        'x-queue-token': token ? token : '',
      },
    });
    if (!response.ok) {
      throw new Error('Failed to get queue status');
    }
    return response.json();
  }

  async addSentence(sentence: string, token: string): Promise<string> {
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
    const data = await response.json();
    return data.sentence; // Return the fixed sentence from the backend
  }

  async getStory(): Promise<{content:string;lastStoryTimestampChange:number; sentencesAddedSinceStart:Array<{sentence:string,timestamp:number}>}> {
    try {
      const response = await fetch(`${this.baseUrl}/api/book/story`);
      if (!response.ok) {
        throw new Error('Failed to fetch story');
      }
      return response.json();
    } catch (error) {
      throw error;
    }
  }
}
