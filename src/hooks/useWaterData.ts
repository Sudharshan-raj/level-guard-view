import { useState, useEffect } from 'react';

interface WaterData {
  currentLevel: number;
  maxLevel: number;
  unit: string;
  sensorId: string;
  location: string;
  lastUpdate: Date;
  status: 'online' | 'offline' | 'error';
  batteryLevel: number;
}

interface HistoricalData {
  time: string;
  level: number;
  timestamp: number;
}

interface AlertItem {
  id: string;
  type: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: Date;
  dismissed?: boolean;
}

export function useWaterData() {
  const [waterData, setWaterData] = useState<WaterData>({
    currentLevel: 2.45,
    maxLevel: 5.0,
    unit: 'meters',
    sensorId: 'WS-001-A7B3',
    location: 'Main Reservoir Tank #1',
    lastUpdate: new Date(),
    status: 'online',
    batteryLevel: 87
  });

  const [warningThreshold, setWarningThreshold] = useState(3.0);
  const [criticalThreshold, setCriticalThreshold] = useState(4.0);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  // Generate initial historical data
  useEffect(() => {
    const generateHistoricalData = () => {
      const data: HistoricalData[] = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000); // Every hour for 24 hours
        const baseLevel = 2.0;
        const variation = Math.sin(i * 0.3) * 0.8 + Math.random() * 0.4 - 0.2;
        const level = Math.max(0.1, baseLevel + variation);
        
        data.push({
          time: time.toISOString(),
          level: Number(level.toFixed(2)),
          timestamp: time.getTime()
        });
      }
      
      return data;
    };

    setHistoricalData(generateHistoricalData());
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWaterData(prev => {
        const variation = (Math.random() - 0.5) * 0.1;
        const newLevel = Math.max(0.1, Math.min(prev.maxLevel, prev.currentLevel + variation));
        
        return {
          ...prev,
          currentLevel: Number(newLevel.toFixed(2)),
          lastUpdate: new Date()
        };
      });

      // Update historical data
      setHistoricalData(prev => {
        const newData = [...prev];
        const now = new Date();
        
        // Add new data point
        newData.push({
          time: now.toISOString(),
          level: waterData.currentLevel,
          timestamp: now.getTime()
        });
        
        // Keep only last 24 hours
        return newData.slice(-24);
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [waterData.currentLevel]);

  // Check for threshold alerts
  useEffect(() => {
    const checkAlerts = () => {
      const now = new Date();
      
      if (waterData.currentLevel >= criticalThreshold) {
        const criticalAlert: AlertItem = {
          id: `critical-${now.getTime()}`,
          type: 'critical',
          message: `Critical water level reached: ${waterData.currentLevel}${waterData.unit}. Immediate action required!`,
          timestamp: now
        };
        
        setAlerts(prev => {
          // Don't add duplicate critical alerts within 5 minutes
          const recentCritical = prev.find(alert => 
            alert.type === 'critical' && 
            !alert.dismissed &&
            now.getTime() - alert.timestamp.getTime() < 5 * 60 * 1000
          );
          
          if (!recentCritical) {
            return [criticalAlert, ...prev];
          }
          return prev;
        });
      } else if (waterData.currentLevel >= warningThreshold) {
        const warningAlert: AlertItem = {
          id: `warning-${now.getTime()}`,
          type: 'warning',
          message: `Warning: Water level approaching critical threshold at ${waterData.currentLevel}${waterData.unit}`,
          timestamp: now
        };
        
        setAlerts(prev => {
          // Don't add duplicate warning alerts within 10 minutes
          const recentWarning = prev.find(alert => 
            alert.type === 'warning' && 
            !alert.dismissed &&
            now.getTime() - alert.timestamp.getTime() < 10 * 60 * 1000
          );
          
          if (!recentWarning) {
            return [warningAlert, ...prev];
          }
          return prev;
        });
      }
    };

    checkAlerts();
  }, [waterData.currentLevel, warningThreshold, criticalThreshold]);

  const handleThresholdChange = (warning: number, critical: number) => {
    setWarningThreshold(warning);
    setCriticalThreshold(critical);
    
    // Add info alert about threshold change
    const infoAlert: AlertItem = {
      id: `threshold-change-${Date.now()}`,
      type: 'info',
      message: `Alert thresholds updated: Warning=${warning}${waterData.unit}, Critical=${critical}${waterData.unit}`,
      timestamp: new Date()
    };
    
    setAlerts(prev => [infoAlert, ...prev]);
  };

  const handleDismissAlert = (id: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === id ? { ...alert, dismissed: true } : alert
      )
    );
  };

  return {
    waterData,
    warningThreshold,
    criticalThreshold,
    historicalData,
    alerts,
    handleThresholdChange,
    handleDismissAlert
  };
}
