export interface ApiService {
  getNextSentences(): Promise<string[]>;
}
export const apiServiceKey = Symbol('ApiService');
export class DefaultApiService implements ApiService {
  async getNextSentences(): Promise<string[]> {
    // Okomentowane prawdziwe wywołanie HTTP:
    // try {
    //   const response = await fetch('https://api.example.com/sentences');
    //   if (!response.ok) {
    //     throw new Error('API request failed');
    //   }
    //   const data = await response.json();
    //   return data.sentences;
    // } catch (error) {
    //   console.error("Fetch error: ", error);
    //   return [];
    // }
    // Na sztywno zwrócone zdania, symulujące opóźnienie wywołania:
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          "Zapaliłem papierosa i spojrzałem na jej ubłocone buty.",
          "Wiedziałem, że to kłamstwo, ale brzmiało wystarczająco dobrze.",
          "Miała głos jak popękane szkło."
        ]);
      }, 500);
    });
  }
}
