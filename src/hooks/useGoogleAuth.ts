import { useState, useEffect, useCallback } from 'react';
import { 
  getAuthUrl, 
  parseHashParams, 
  clearHashParams, 
  fetchUserInfo, 
  fetchGmailMessages, 
  parseJobEmail,
  UserInfo 
} from '@/lib/googleAuth';
import { Application } from '@/types/application';
import { useToast } from '@/hooks/use-toast';

const ACCESS_TOKEN_KEY = 'gmail_access_token';

export const useGoogleAuth = () => {
  const [accessToken, setAccessToken] = useState<string | null>(() => 
    localStorage.getItem(ACCESS_TOKEN_KEY)
  );
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);
  const { toast } = useToast();

  // Check for OAuth callback on mount
  useEffect(() => {
    const { accessToken: token, error } = parseHashParams();
    
    if (token) {
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
      setAccessToken(token);
      clearHashParams();
      toast({
        title: "Connected to Gmail",
        description: "Successfully connected your Gmail account.",
      });
    } else if (error) {
      toast({
        title: "Authentication Error",
        description: error,
        variant: "destructive",
      });
      clearHashParams();
    }
  }, [toast]);

  // Fetch user info when token is available
  useEffect(() => {
    if (accessToken && !user) {
      fetchUserInfo(accessToken)
        .then(setUser)
        .catch((error) => {
          console.error('Failed to fetch user info:', error);
          // Token might be expired
          handleDisconnect();
        });
    }
  }, [accessToken, user]);

  const handleConnect = useCallback(() => {
    window.location.href = getAuthUrl();
  }, []);

  const handleDisconnect = useCallback(() => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    setAccessToken(null);
    setUser(null);
    setApplications([]);
    toast({
      title: "Disconnected",
      description: "Your Gmail account has been disconnected.",
    });
  }, [toast]);

  const fetchApplications = useCallback(async () => {
    if (!accessToken) return;
    
    setIsLoading(true);
    try {
      const messages = await fetchGmailMessages(accessToken);
      
      // Parse messages into applications
      const parsedApps = messages.map(parseJobEmail);
      
      // Deduplicate by company (keep the most recent)
      const companyMap = new Map<string, Application>();
      
      parsedApps.forEach((app) => {
        const key = app.company.toLowerCase();
        const existing = companyMap.get(key);
        
        if (!existing || new Date(app.appliedDate) > new Date(existing.appliedDate)) {
          companyMap.set(key, {
            ...app,
            location: 'From Email',
            interviewRounds: [],
            lastUpdated: app.appliedDate,
          });
        } else if (existing) {
          // Update status if this email has a more advanced status
          const statusOrder: string[] = ['applied', 'screening', 'interview', 'offer', 'rejected'];
          const existingIndex = statusOrder.indexOf(existing.status);
          const newIndex = statusOrder.indexOf(app.status);
          const isRejected = app.status === 'rejected';
          
          if (isRejected || (newIndex > existingIndex && !isRejected)) {
            companyMap.set(key, {
              ...existing,
              status: app.status,
              lastUpdated: app.appliedDate,
            });
          }
        }
      });
      
      const uniqueApps = Array.from(companyMap.values()).sort(
        (a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()
      );
      
      setApplications(uniqueApps);
      
      toast({
        title: "Emails Synced",
        description: `Found ${uniqueApps.length} job applications from your Gmail.`,
      });
    } catch (error) {
      console.error('Failed to fetch applications:', error);
      toast({
        title: "Sync Failed",
        description: "Failed to fetch emails. Please try reconnecting.",
        variant: "destructive",
      });
      // Token might be expired
      handleDisconnect();
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, toast, handleDisconnect]);

  // Auto-fetch applications when connected
  useEffect(() => {
    if (accessToken && applications.length === 0 && !isLoading) {
      fetchApplications();
    }
  }, [accessToken, applications.length, isLoading, fetchApplications]);

  return {
    isConnected: !!accessToken,
    user,
    isLoading,
    applications,
    handleConnect,
    handleDisconnect,
    fetchApplications,
    setApplications,
  };
};
