import { motion } from 'framer-motion';
import { CheckCircle, Clock, FileText, XCircle } from 'lucide-react';

const BlockOfficerAnalyticsCards = () => {
  const analyticsData = [
    {
      title: 'Total Claims',
      value: '1,247',
      icon: FileText,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Pending at Block',
      value: '89',
      icon: Clock,
      color: 'bg-yellow-500',
      change: '+5%',
      changeType: 'neutral'
    },
    {
      title: 'Approved & Forwarded',
      value: '1,056',
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '+18%',
      changeType: 'positive'
    },
    {
      title: 'Rejected / Sent Back',
      value: '102',
      icon: XCircle,
      color: 'bg-red-500',
      change: '-3%',
      changeType: 'negative'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {analyticsData.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      card.changeType === 'positive' ? 'text-green-600' :
                      card.changeType === 'negative' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {card.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default BlockOfficerAnalyticsCards;