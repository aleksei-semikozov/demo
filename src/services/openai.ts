import OpenAI from 'openai';

export const AzureOpenAIConfig = {
  dangerouslyAllowBrowser: true,
  deployment: 'gpt-4o-mini',
  apiVersion: '2024-02-01',
  endpoint: 'https://public-api.devexpress.com/demo-openai',
  apiKey: 'DEMO',
}

const openai = new OpenAI({
  apiKey: AzureOpenAIConfig.apiKey, 
  baseURL: `${AzureOpenAIConfig.endpoint}/openai/deployments/${AzureOpenAIConfig.deployment}`, 
  defaultHeaders: {
    'api-key': AzureOpenAIConfig.apiKey,
  },
  defaultQuery: {
    'api-version': AzureOpenAIConfig.apiVersion,
  },
  dangerouslyAllowBrowser: AzureOpenAIConfig.dangerouslyAllowBrowser, 
});

export default openai