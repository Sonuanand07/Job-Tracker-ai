import { useState } from 'react';
import { Send, CheckCircle, XCircle, Clock, Award, Mail } from 'lucide-react';
import { Header } from '@/components/Header';
import { StatsCard } from '@/components/StatsCard';
import { KanbanBoard } from '@/components/KanbanBoard';
import { ApplicationDetails } from '@/components/ApplicationDetails';
import { AddApplicationModal } from '@/components/AddApplicationModal';
import { ConnectGmailModal } from '@/components/ConnectGmailModal';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';
import { Application } from '@/types/application';
import { useToast } from '@/hooks/use-toast';
import { useGoogleAuth } from '@/hooks/useGoogleAuth';

const Index = () => {
  const { 
    isConnected, 
    user, 
    isLoading, 
    applications, 
    handleConnect, 
    handleDisconnect, 
    fetchApplications,
    setApplications 
  } = useGoogleAuth();
  
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showGmailModal, setShowGmailModal] = useState(false);
  const { toast } = useToast();

  const stats = {
    total: applications.length,
    shortlisted: applications.filter(a => ['screening', 'interview', 'offer'].includes(a.status)).length,
    interviewing: applications.filter(a => a.status === 'interview').length,
    offers: applications.filter(a => a.status === 'offer').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  };

  const handleAddApplication = (newApp: Omit<Application, 'id' | 'lastUpdated'>) => {
    const application: Application = {
      ...newApp,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    setApplications([application, ...applications]);
    toast({
      title: "Application Added",
      description: `${newApp.company} - ${newApp.position} has been added to your tracker.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onAddApplication={() => setShowAddModal(true)}
        onConnectGmail={() => setShowGmailModal(true)}
        onDisconnect={handleDisconnect}
        onRefresh={fetchApplications}
        isConnected={isConnected}
        isLoading={isLoading}
        user={user}
      />
      
      <main className="container px-4 md:px-8 py-8">
        {/* Hero Section */}
        <section className="mb-8 opacity-0 animate-fade-in">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2 text-foreground">
            <span className="bg-gradient-to-r from-primary to-info bg-clip-text text-transparent">
              Your Job Search
            </span>
            {' '}Dashboard
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            {isConnected 
              ? `Connected as ${user?.email || 'your account'}. Your job applications are synced from Gmail.`
              : 'Connect your Gmail to automatically sync application updates and interview schedules.'
            }
          </p>
        </section>

        {/* Connect Gmail CTA (if not connected) */}
        {!isConnected && (
          <section className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-info/10 border border-primary/20 opacity-0 animate-slide-up">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-info">
                  <Mail className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Connect Gmail to Get Started</h3>
                  <p className="text-sm text-muted-foreground">Automatically track your job applications from your inbox</p>
                </div>
              </div>
              <button 
                onClick={handleConnect}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-info text-primary-foreground font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
              >
                Connect Gmail
              </button>
            </div>
          </section>
        )}

        {/* Stats Grid */}
        <section className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <StatsCard
            title="Total Applied"
            value={stats.total}
            icon={Send}
            color="primary"
            delay={100}
          />
          <StatsCard
            title="Shortlisted"
            value={stats.shortlisted}
            trend={stats.total > 0 ? `${Math.round((stats.shortlisted / stats.total) * 100)}% success rate` : undefined}
            icon={CheckCircle}
            color="info"
            delay={200}
          />
          <StatsCard
            title="Interviewing"
            value={stats.interviewing}
            icon={Clock}
            color="warning"
            delay={300}
          />
          <StatsCard
            title="Offers"
            value={stats.offers}
            icon={Award}
            color="success"
            delay={400}
          />
          <StatsCard
            title="Rejected"
            value={stats.rejected}
            icon={XCircle}
            color="destructive"
            delay={500}
          />
        </section>

        {/* Analytics Charts */}
        <section className="mb-8">
          <h3 className="font-display text-xl font-semibold mb-4 text-foreground opacity-0 animate-fade-in" style={{ animationDelay: '400ms' }}>
            Analytics Overview
          </h3>
          <AnalyticsCharts applications={applications} />
        </section>

        {/* Kanban Board */}
        <section>
          <h3 className="font-display text-xl font-semibold mb-4 text-foreground opacity-0 animate-fade-in" style={{ animationDelay: '600ms' }}>
            Application Pipeline
          </h3>
          <KanbanBoard 
            applications={applications}
            onSelectApplication={setSelectedApp}
          />
        </section>
      </main>

      {/* Modals */}
      {selectedApp && (
        <ApplicationDetails 
          application={selectedApp}
          onClose={() => setSelectedApp(null)}
        />
      )}

      {showAddModal && (
        <AddApplicationModal 
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddApplication}
        />
      )}

      {showGmailModal && (
        <ConnectGmailModal 
          onClose={() => setShowGmailModal(false)}
          onConnect={handleConnect}
        />
      )}
    </div>
  );
};

export default Index;
