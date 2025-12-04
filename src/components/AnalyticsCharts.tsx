import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Application } from '@/types/application';

interface AnalyticsChartsProps {
  applications: Application[];
}

const COLORS = {
  applied: 'hsl(199, 89%, 48%)',
  screening: 'hsl(38, 92%, 50%)',
  interview: 'hsl(217, 91%, 55%)',
  offer: 'hsl(142, 76%, 36%)',
  rejected: 'hsl(0, 84%, 60%)',
};

const STATUS_LABELS = {
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interviewing',
  offer: 'Offers',
  rejected: 'Rejected',
};

export const AnalyticsCharts = ({ applications }: AnalyticsChartsProps) => {
  // Status distribution data
  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusData = Object.entries(statusCounts).map(([status, count]) => ({
    name: STATUS_LABELS[status as keyof typeof STATUS_LABELS] || status,
    value: count,
    color: COLORS[status as keyof typeof COLORS] || '#888',
  }));

  // Source distribution data
  const sourceCounts = applications.reduce((acc, app) => {
    const source = app.source === 'email' ? 'Gmail' : 'Manual';
    acc[source] = (acc[source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sourceData = Object.entries(sourceCounts).map(([source, count]) => ({
    name: source,
    value: count,
    color: source === 'Gmail' ? 'hsl(217, 91%, 55%)' : 'hsl(220, 9%, 46%)',
  }));

  // Success rate calculation
  const total = applications.length;
  const positive = applications.filter(a => ['screening', 'interview', 'offer'].includes(a.status)).length;
  const successRate = total > 0 ? Math.round((positive / total) * 100) : 0;

  const successData = [
    { name: 'Positive Response', value: positive, color: 'hsl(142, 76%, 36%)' },
    { name: 'No Response/Rejected', value: total - positive, color: 'hsl(220, 13%, 91%)' },
  ];

  if (applications.length === 0) {
    return (
      <div className="chart-card text-center py-12">
        <p className="text-muted-foreground">Connect Gmail or add applications to see analytics</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-0 animate-slide-up" style={{ animationDelay: '500ms' }}>
      {/* Status Distribution */}
      <div className="chart-card">
        <h3 className="font-display font-semibold text-foreground mb-4">Application Status</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(0 0% 100%)', 
                border: '1px solid hsl(220 13% 91%)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Legend 
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => <span className="text-xs text-muted-foreground">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Success Rate */}
      <div className="chart-card">
        <h3 className="font-display font-semibold text-foreground mb-4">Response Rate</h3>
        <div className="relative">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={successData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {successData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(0 0% 100%)', 
                  border: '1px solid hsl(220 13% 91%)',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <span className="font-display text-3xl font-bold text-success">{successRate}%</span>
              <p className="text-xs text-muted-foreground">Success</p>
            </div>
          </div>
        </div>
      </div>

      {/* Source Distribution */}
      <div className="chart-card">
        <h3 className="font-display font-semibold text-foreground mb-4">Application Source</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={sourceData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {sourceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(0 0% 100%)', 
                border: '1px solid hsl(220 13% 91%)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
            <Legend 
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => <span className="text-xs text-muted-foreground">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
