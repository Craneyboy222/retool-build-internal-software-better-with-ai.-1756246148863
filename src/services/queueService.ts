import Bull from 'bull';

class QueueService {
  private jobQueue: Bull.Queue;

  constructor() {
    this.jobQueue = new Bull('job-queue', {
      redis: {
        host: '127.0.0.1',
        port: 6379
      }
    });

    this.processJobs();
  }

  public async addJob(data: any) {
    try {
      await this.jobQueue.add(data);
    } catch (error) {
      console.error('Job queue add error:', error);
    }
  }

  private processJobs() {
    this.jobQueue.process(async (job) => {
      console.log('Processing job:', job.data);
      // Add job processing logic here
    });
  }
}

export default new QueueService();