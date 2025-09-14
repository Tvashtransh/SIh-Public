import { motion } from 'framer-motion';
import {
    CheckCircle,
    Clock,
    Eye,
    FileText,
    XCircle
} from 'lucide-react';
import { useState } from 'react';

const ClaimsTable = ({ statusFilter = 'all' }) => {
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Dummy data for claims
  const claims = [
    {
      id: 'FRA-2024-001',
      applicant: 'Rajesh Kumar',
      village: 'Village A',
      type: 'Individual Forest Rights',
      status: 'pending',
      submittedDate: '2024-01-15',
      area: '2.5 acres',
      documents: ['ID Proof', 'Land Documents', 'Photos'],
      priority: 'high'
    },
    {
      id: 'FRA-2024-002',
      applicant: 'Priya Sharma',
      village: 'Village B',
      type: 'Community Forest Rights',
      status: 'approved',
      submittedDate: '2024-01-12',
      area: '15 acres',
      documents: ['Community Resolution', 'Land Survey', 'Photos'],
      priority: 'medium'
    },
    {
      id: 'FRA-2024-003',
      applicant: 'Amit Singh',
      village: 'Village C',
      type: 'Individual Forest Rights',
      status: 'rejected',
      submittedDate: '2024-01-10',
      area: '1.8 acres',
      documents: ['ID Proof', 'Land Documents'],
      priority: 'low'
    },
    {
      id: 'FRA-2024-004',
      applicant: 'Sunita Devi',
      village: 'Village A',
      type: 'Community Forest Resource Rights',
      status: 'pending',
      submittedDate: '2024-01-18',
      area: '25 acres',
      documents: ['Community Resolution', 'Resource Plan', 'Photos'],
      priority: 'high'
    },
    {
      id: 'FRA-2024-005',
      applicant: 'Vikram Patel',
      village: 'Village D',
      type: 'Individual Forest Rights',
      status: 'approved',
      submittedDate: '2024-01-08',
      area: '3.2 acres',
      documents: ['ID Proof', 'Land Documents', 'Photos', 'Witness Statements'],
      priority: 'medium'
    }
  ];

  const filteredClaims = statusFilter === 'all'
    ? claims
    : claims.filter(claim => claim.status === statusFilter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const handleApprove = (claimId) => {
    console.log('Approving claim:', claimId);
    // Here you would typically make an API call
  };

  const handleReject = (claimId) => {
    console.log('Rejecting claim:', claimId);
    // Here you would typically make an API call
  };

  const handleViewDetails = (claim) => {
    setSelectedClaim(claim);
    setShowDetailsModal(true);
  };

  const handleViewMap = (claim) => {
    console.log('Viewing map for claim:', claim.id);
    // Here you would typically open a map modal or redirect to GIS view
  };

  const handleViewDocuments = (claim) => {
    console.log('Viewing documents for claim:', claim.id);
    // Here you would typically open a documents modal or redirect to documents view
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Claims Management
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {filteredClaims.length} of {claims.length} claims
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Claim ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Applicant Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Land Area
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredClaims.map((claim, index) => (
                <motion.tr
                  key={claim.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {claim.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {claim.applicant}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                    {claim.area}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                    {claim.type === 'Individual Forest Rights' ? 'IFR' : 'CFR'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                      {getStatusIcon(claim.status)}
                      <span className="ml-1 capitalize">{claim.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewDetails(claim)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {claim.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApprove(claim.id)}
                            className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                            title="Approve"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleReject(claim.id)}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            title="Reject"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredClaims.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
              No claims found
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              No claims match the selected filter criteria.
            </p>
          </div>
        )}
      </div>

      {/* Claim Details Modal */}
      {showDetailsModal && selectedClaim && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Claim Details - {selectedClaim.id}
                </h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Applicant
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">
                    {selectedClaim.applicant}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Village
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">
                    {selectedClaim.village}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Claim Type
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">
                    {selectedClaim.type}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Area
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">
                    {selectedClaim.area}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Submitted Date
                  </label>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">
                    {selectedClaim.submittedDate}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Priority
                  </label>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getPriorityColor(selectedClaim.priority)}`}>
                    {selectedClaim.priority}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Documents Submitted
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedClaim.documents.map((doc, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                    >
                      {doc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  Close
                </button>
                {selectedClaim.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(selectedClaim.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(selectedClaim.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default ClaimsTable;