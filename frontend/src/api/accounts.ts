export interface Account {
  'account-number': string;
  balance: number;
  'custom-name': string;
}

const API_URL = 'http://localhost:8080/exp-api/accounts';
const ADD_ACCOUNT_URL = 'http://localhost:8080/exp-api/add_account';

export async function fetchAccounts(): Promise<Account[]> {
  const response = await fetch(API_URL);

  if (!response.ok)
    throw new Error(`Failed to fetch accounts: ${response.status} ${response.statusText}`);

  return response.json();
}

export async function addAccount(account: Account): Promise<void> {
  const params = new URLSearchParams({
    'Account number': account['account-number'],
    Balance: String(account.balance),
    'Custom name': account['custom-name'],
  });

  const response = await fetch(`${ADD_ACCOUNT_URL}?${params}`, { method: 'POST' });

  if (!response.ok)
    throw new Error(`Failed to add account: ${response.status} ${response.statusText}`);
}
