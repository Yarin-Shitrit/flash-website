import type { CRMProvider } from '../types';

// TODO: Fill in with real HubSpot API calls
// Docs: https://developers.hubspot.com/docs/api/overview
export const hubspotCRMProvider: CRMProvider = {
  async onCustomerCreated(_user) {
    // TODO: POST /crm/v3/objects/contacts
  },
  async onCustomerUpdated(_user, _changes) {
    // TODO: PATCH /crm/v3/objects/contacts/{id}
  },
  async onOrderPlaced(_order, _customer) {
    // TODO: POST /crm/v3/objects/deals + associate contact
  },
  async onOrderStatusChanged(_order, _oldStatus, _newStatus) {
    // TODO: PATCH deal stage
  },
};
