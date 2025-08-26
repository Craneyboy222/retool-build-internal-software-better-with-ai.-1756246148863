import { Queue } from 'bull';
import { logger } from './logger';

const queue = new Queue('task-queue');

export const addTaskToQueue = async (taskName: string, data: any) => {
  try {
    await queue.add(taskName, data);
    logger.info(`Task added to queue: ${taskName}`);
  } catch (error) {
    logger.error(`Error adding task to queue: ${taskName}`, error);
  }
};

export const processQueue = (taskName: string, processor: Function) => {
  try {
    queue.process(taskName, async (job) => {
      await processor(job);
    });
    logger.info(`Queue processor set for task: ${taskName}`);
  } catch (error) {
    logger.error(`Error setting queue processor for task: ${taskName}`, error);
  }
};