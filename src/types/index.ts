export interface LineUser {
  userId: string;
  displayName: string;
  status: 'active' | 'inactive' | 'blocked';
}

export interface Transaction {
  transaction: string;
  amount: number;
}

export interface BillingFormData {
  userId: string;
  statementMonth: string;
  transactionData: Transaction[];
}

export interface SendFlexMessageRequest {
  userId: string;
  statementMonth: string;
  transactionData: Transaction[];
}

export interface SendFlexMessageResponse {
  success: boolean;
  message?: string;
  error?: string;
}
