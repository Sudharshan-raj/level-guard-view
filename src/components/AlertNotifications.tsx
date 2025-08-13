import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Bell, AlertTriangle, Info, X } from "lucide-react";

interface AlertItem {
  id: string;
  type: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: Date;
  dismissed?: boolean;
}

interface AlertNotificationsProps {
  alerts: AlertItem[];
  onDismissAlert: (id: string) => void;
}

export function AlertNotifications({ alerts, onDismissAlert }: AlertNotificationsProps) {
  const activeAlerts = alerts.filter(alert => !alert.dismissed);
  
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getAlertClass = (type: string) => {
    switch (type) {
      case 'critical':
        return 'border-water-critical bg-water-critical/10';
      case 'warning':
        return 'border-water-warning bg-water-warning/10';
      default:
        return 'border-primary bg-primary/10';
    }
  };

  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-water-critical text-water-critical-foreground';
      case 'warning':
        return 'bg-water-warning text-water-warning-foreground';
      default:
        return 'bg-primary text-primary-foreground';
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Active Alerts</CardTitle>
          </div>
          {activeAlerts.length > 0 && (
            <Badge variant="secondary" className="bg-primary text-primary-foreground">
              {activeAlerts.length}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {activeAlerts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No active alerts</p>
            <p className="text-sm">System is operating normally</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activeAlerts
              .sort((a, b) => {
                // Sort by priority: critical > warning > info
                const priorityOrder = { critical: 3, warning: 2, info: 1 };
                return priorityOrder[b.type] - priorityOrder[a.type];
              })
              .map((alert) => (
                <Alert key={alert.id} className={getAlertClass(alert.type)}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-0.5">
                        {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant="secondary" 
                            className={`${getBadgeClass(alert.type)} text-xs`}
                          >
                            {alert.type.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {alert.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <AlertDescription className="text-sm">
                          {alert.message}
                        </AlertDescription>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDismissAlert(alert.id)}
                      className="h-6 w-6 p-0 hover:bg-background/50"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </Alert>
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}