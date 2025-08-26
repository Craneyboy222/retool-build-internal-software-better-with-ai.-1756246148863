import Redis from 'ioredis';

class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  public async set(key: string, value: string, ttl: number) {
    try {
      await this.client.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Redis set error:', error);
    }
  }

  public async get(key: string): Promise<string | null> {
    try {
      return await this.client.get(key);
    } catch (error) {
      console.error('Redis get error:', error);
      return null;
    }
  }

  public async del(key: string) {
    try {
      await this.client.del(key);
    } catch (error) {
      console.error('Redis del error:', error);
    }
  }
}

export default new CacheService();