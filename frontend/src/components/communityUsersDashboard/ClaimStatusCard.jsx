import { ClockIcon, ExclamationTriangleIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolidIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';

const steps = [
  {
    id: 1,
    name: 'Application',
    description: 'Initial application submitted',
    estimatedDays: 1,
    status: 'completed'
  },
  {
    id: 2,
    name: 'Gram Sabha',
    description: 'Verification by Gram Sabha',
    estimatedDays: 15,
    status: 'in-progress'
  },
  {
    id: 3,
    name: 'GIS Mapping',
    description: 'Land mapping and verification',
    estimatedDays: 30,
    status: 'pending'
  },
  {
    id: 4,
    name: 'District',
    description: 'District level approval',
    estimatedDays: 45,
    status: 'pending'
  },
  {
    id: 5,
    name: 'Title Granted',
    description: 'Final title deed issued',
    estimatedDays: 60,
    status: 'pending'
  },
];

export default function ClaimStatusCard({ claimId = "FRA-2025-001", autoUpdate = true }) {
  const [currentStep, setCurrentStep] = useState(2);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    if (!autoUpdate) return;

    const interval = setInterval(() => {
      // Simulate occasional status updates
      if (Math.random() < 0.1 && currentStep < steps.length) {
        setCurrentStep(prev => prev + 1);
        setLastUpdated(new Date());
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [currentStep, autoUpdate]);

  const refreshStatus = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsLoading(false);
  };

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'in-progress';
    return 'pending';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleSolidIcon className="h-6 w-6 text-green-500" />;
      case 'in-progress':
        return <LightBulbIcon className="h-6 w-6 text-numbering animate-pulse" />;
      case 'pending':
        return <div className="h-6 w-6 rounded-full border-2 border-gray-300" />;
      case 'error':
        return <ExclamationTriangleIcon className="h-6 w-6 text-red-500 dark:text-red-400" />;
      default:
        return <div className="h-6 w-6 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 dark:text-green-400';
      case 'in-progress':
        return 'text-numbering';
      case 'pending':
        return 'text-gray-400 dark:text-gray-500';
      case 'error':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-400 dark:text-gray-500';
    }
  };

  const getProgressPercentage = () => {
    return ((currentStep - 1) / (steps.length - 1)) * 100;
  };

  return (
    <div className="card">
      <div className="section-heading mb-4 -mx-6 -mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Claim Status Tracker</h2>
          <button
            onClick={refreshStatus}
            disabled={isLoading}
            className="text-sm text-bg-1 hover:text-bg-heading disabled:opacity-50 flex items-center gap-1"
          >
            <ClockIcon className="h-4 w-4" />
            {isLoading ? 'Updating...' : 'Refresh'}
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Claim ID: {claimId}</p>
      </div>

      <div className="space-y-4">
        {steps.map((step) => {
          const status = getStepStatus(step.id);
          return (
            <div key={step.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                {getStatusIcon(status)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <p className={`step-number mr-2 ${getStatusColor(status)}`}>{step.id}.</p>
                    <p className={`text-sm font-medium ${status === 'completed' ? 'line-through text-gray-500 dark:text-gray-400' : ''}`}>
                      {step.name}
                    </p>
                  </div>
                  {status === 'in-progress' && (
                    <span className="text-xs bg-numbering/10 text-numbering px-2 py-1 rounded-full">
                      In Progress
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                <p className="text-xs text-gray-400 mt-1">
                  Est. {step.estimatedDays} days • {status === 'completed' ? 'Completed' : status === 'in-progress' ? 'Processing' : 'Pending'}
                </p>
              </div>
            </div>
          );
        })}

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm text-gray-500">{Math.round(getProgressPercentage())}% Complete</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-3 bg-gradient-to-r from-numbering to-bg-1 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${getProgressPercentage()}%` }}
            />
          </div>
        </div>

        {/* Status Summary */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Last Updated:</span>
            <span className="font-medium">{lastUpdated.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-600">Current Stage:</span>
            <span className="font-medium text-numbering">{steps[currentStep - 1]?.name}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-600">Est. Completion:</span>
            <span className="font-medium">
              {new Date(Date.now() + (steps[steps.length - 1 - currentStep]?.estimatedDays || 0) * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}