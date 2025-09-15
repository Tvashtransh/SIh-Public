import { motion } from 'framer-motion';
import {
    FileText,
    Filter,
    Upload
} from 'lucide-react';

const ClaimManagement = () => {
  const claimStats = [
    { label: 'Total Claims', value: '1,247', color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Pending Review', value: '89', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { label: 'Approved', value: '1,089', color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Rejected', value: '69', color: 'text-red-600', bg: 'bg-red-100' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Claim Management</h1>
            <p className="text-gray-600 mt-1">Manage and review all claims at district level</p>
          </div>

          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-[#5a1c2d] text-white rounded-lg hover:bg-[#4a1825] transition-colors">
              <Upload className="h-4 w-4" />
              <span>Export Data</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 border border-[#5a1c2d] text-[#5a1c2d] rounded-lg hover:bg-[#5a1c2d] hover:text-white transition-colors">
              <Filter className="h-4 w-4" />
              <span>Advanced Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {claimStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color} mt-1`}>{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <FileText className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Claims Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">All Claims</h2>
          <p className="text-gray-600 mt-1">Comprehensive view of all claims in the district</p>
        </div>

        <div className="p-6">
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">Claims Table Component</h3>
            <p className="text-gray-600">The detailed claims table will be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimManagement;