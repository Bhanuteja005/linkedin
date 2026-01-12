import { Request, Response } from 'express';
import linkedInService from '../services/linkedin.service';
import { successResponse, errorResponse } from '../utils/response';
import { Logger } from '../utils/logger';

export class LinkedInTestController {
  /**
   * Test LinkedIn API connection
   */
  async testConnection(_req: Request, res: Response): Promise<Response | void> {
    try {
      const result = await linkedInService.testConnection();

      if (result.connected) {
        Logger.info('LinkedIn API connection test successful');
        return successResponse(res, 'LinkedIn API connection successful', result);
      } else {
        Logger.warn('LinkedIn API connection test failed');
        return errorResponse(res, 'LinkedIn API connection failed', 500);
      }
    } catch (error: any) {
      Logger.error('Error testing connection', error);
      return errorResponse(res, 'Failed to test connection', 500, error.message);
    }
  }

  /**
   * Test post creation (dry run - validates data but doesn't actually post)
   */
  async testPost(req: Request, res: Response): Promise<Response | void> {
    try {
      const { text, type } = req.body;

      if (!text) {
        return errorResponse(res, 'Missing required parameter: text', 400);
      }

      // Validate that we can get user profile (token is valid)
      const profile = await linkedInService.getUserProfile();

      const testData = {
        postType: type || 'text',
        text,
        author: profile,
        status: 'TEST - Would be posted if this was a real request',
      };

      Logger.info('Post test successful');
      return successResponse(res, 'Post validation successful', testData);
    } catch (error: any) {
      Logger.error('Error testing post', error);
      return errorResponse(res, 'Failed to validate post', 500, error.message);
    }
  }

  /**
   * Health check endpoint
   */
  async healthCheck(_req: Request, res: Response): Promise<Response | void> {
    return successResponse(res, 'API is running', {
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'LinkedIn NovaLink Backend',
    });
  }
}

export default new LinkedInTestController();
