import { apiService } from './api.service';
import { API_CONFIG } from '../config/api.config';
import type {
  SubmitQuestionnaireRequest,
  QuestionnaireResponse,
} from '../types/api';

class QuestionnaireService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async submitAnswers(request: SubmitQuestionnaireRequest): Promise<QuestionnaireResponse> {
    // In production: const response = await apiService.post<QuestionnaireResponse>(API_CONFIG.endpoints.questionnaire.submit, request);
    // return response.data;
    
    // Mock response
    return this.getMockResponse();
  }

  private async getMockResponse(): Promise<QuestionnaireResponse> {
    // Store questionnaire completion
    localStorage.setItem('questionnaire_completed', 'true');

    return {
      success: true,
      message: 'Questionnaire submitted successfully',
    };
  }
}

export const questionnaireService = new QuestionnaireService();
