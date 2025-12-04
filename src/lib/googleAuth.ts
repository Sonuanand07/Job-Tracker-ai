// Google OAuth Configuration
export const GOOGLE_CONFIG = {
  clientId: '238806798888-1tqh3ncvfpqn3c4fiq43qn4lsvr1rbg5.apps.googleusercontent.com',
  scopes: [
    'https://www.googleapis.com/auth/gmail.readonly',
    'https://www.googleapis.com/auth/userinfo.email',
    'https://www.googleapis.com/auth/userinfo.profile',
  ].join(' '),
  redirectUri: window.location.origin,
};

export const getAuthUrl = () => {
  const params = new URLSearchParams({
    client_id: GOOGLE_CONFIG.clientId,
    redirect_uri: GOOGLE_CONFIG.redirectUri,
    response_type: 'token',
    scope: GOOGLE_CONFIG.scopes,
    include_granted_scopes: 'true',
    prompt: 'consent',
  });
  
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
};

export const parseHashParams = (): { accessToken: string | null; error: string | null } => {
  const hash = window.location.hash.substring(1);
  const params = new URLSearchParams(hash);
  
  return {
    accessToken: params.get('access_token'),
    error: params.get('error'),
  };
};

export const clearHashParams = () => {
  window.history.replaceState(null, '', window.location.pathname);
};

export interface GmailMessage {
  id: string;
  snippet: string;
  payload: {
    headers: Array<{ name: string; value: string }>;
    body?: { data?: string };
    parts?: Array<{ body?: { data?: string } }>;
  };
  internalDate: string;
}

export interface UserInfo {
  email: string;
  name: string;
  picture: string;
}

export const fetchUserInfo = async (accessToken: string): Promise<UserInfo> => {
  const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch user info');
  }
  
  return response.json();
};

export const fetchGmailMessages = async (accessToken: string): Promise<GmailMessage[]> => {
  // Search for job-related emails
  const query = encodeURIComponent(
    'subject:(application OR applied OR interview OR offer OR rejected OR shortlisted OR "thank you for applying" OR "your application" OR hiring OR recruitment OR position OR "job opportunity")'
  );
  
  const listResponse = await fetch(
    `https://www.googleapis.com/gmail/v1/users/me/messages?q=${query}&maxResults=100`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  
  if (!listResponse.ok) {
    throw new Error('Failed to fetch messages');
  }
  
  const listData = await listResponse.json();
  
  if (!listData.messages || listData.messages.length === 0) {
    return [];
  }
  
  // Fetch full message details
  const messages = await Promise.all(
    listData.messages.slice(0, 50).map(async (msg: { id: string }) => {
      const msgResponse = await fetch(
        `https://www.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=full`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      return msgResponse.json();
    })
  );
  
  return messages;
};

// Parse email to extract job application info
export const parseJobEmail = (message: GmailMessage) => {
  const headers = message.payload.headers;
  const subject = headers.find(h => h.name.toLowerCase() === 'subject')?.value || '';
  const from = headers.find(h => h.name.toLowerCase() === 'from')?.value || '';
  const date = new Date(parseInt(message.internalDate));
  
  // Extract company name from sender or subject
  let company = '';
  const fromMatch = from.match(/^([^<]+)/);
  if (fromMatch) {
    company = fromMatch[1].trim()
      .replace(/Careers|Recruiting|HR|Talent|Team|Jobs|Hiring|noreply|no-reply/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  
  // If company is empty or too generic, try to extract from email domain
  if (!company || company.length < 2) {
    const domainMatch = from.match(/@([^.]+)\./);
    if (domainMatch) {
      company = domainMatch[1].charAt(0).toUpperCase() + domainMatch[1].slice(1);
    }
  }
  
  // Determine status from subject/snippet
  let status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' = 'applied';
  const lowerSubject = subject.toLowerCase();
  const lowerSnippet = message.snippet.toLowerCase();
  const combined = lowerSubject + ' ' + lowerSnippet;
  
  if (combined.includes('offer') || combined.includes('congratulations') || combined.includes('selected')) {
    status = 'offer';
  } else if (combined.includes('reject') || combined.includes('unfortunately') || combined.includes('not moving forward') || combined.includes('other candidates')) {
    status = 'rejected';
  } else if (combined.includes('interview') || combined.includes('schedule') || combined.includes('call') || combined.includes('meet')) {
    status = 'interview';
  } else if (combined.includes('review') || combined.includes('shortlist') || combined.includes('next step')) {
    status = 'screening';
  }
  
  // Extract position from subject if possible
  let position = 'Position';
  const positionPatterns = [
    /for\s+(?:the\s+)?(?:position\s+of\s+)?([^-–—|]+?)(?:\s+at|\s+position|\s*[-–—|]|$)/i,
    /(?:role|position|job):\s*([^-–—|]+)/i,
    /applying\s+(?:for|to)\s+([^-–—|]+)/i,
  ];
  
  for (const pattern of positionPatterns) {
    const match = subject.match(pattern);
    if (match && match[1]) {
      position = match[1].trim();
      break;
    }
  }
  
  return {
    id: message.id,
    company: company || 'Unknown Company',
    position,
    status,
    appliedDate: date.toISOString().split('T')[0],
    emailSubject: subject,
    snippet: message.snippet,
    source: 'email' as const,
  };
};
