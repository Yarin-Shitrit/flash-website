import type { CRMProvider } from './types';
import { mockCRMProvider } from './providers/mock';
import { hubspotCRMProvider } from './providers/hubspot';

function getCRMProvider(): CRMProvider {
  const provider = process.env.CRM_PROVIDER || 'mock';
  switch (provider) {
    case 'hubspot': return hubspotCRMProvider;
    case 'mock':
    default: return mockCRMProvider;
  }
}

export const crm = getCRMProvider();
