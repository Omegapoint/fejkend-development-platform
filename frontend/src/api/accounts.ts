export interface Account {
  'account-number': string;
  balance: number;
  'custom-name': string;
}

const API_URL = 'http://localhost:8080/exp-api/accounts';

export async function fetchAccounts(): Promise<Account[]> {
  const response = await fetch(API_URL);

  if (!response.ok)
    throw new Error(`Failed to fetch accounts: ${response.status} ${response.statusText}`);

  return response.json();
}
