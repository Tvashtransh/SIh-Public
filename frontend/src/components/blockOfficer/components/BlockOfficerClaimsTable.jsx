import { motion } from 'framer-motion';
import { CheckCircle, Eye, FileText, MapPin, XCircle } from 'lucide-react';
import { useState } from 'react';

const BlockOfficerClaimsTable = ({ statusFilter, searchTerm }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const mockClaims = [
    {
      id: 'CLM-2025-001',
      applicant: 'Rajesh Kumar',
      gramSabha: 'Village A',
      landSize: '5.2 acres',
      type: 'IFR',
      status: 'pending',
      submittedDate: '2025-01-15',
      priority: 'high',
      documents: 3
    },
    {
      id: 'CLM-2025-002',
      applicant: 'Priya Singh',
      gramSabha: 'Village B',
      landSize: '3.8 acres',
      type: 'CR',
      status: 'approved',
      submittedDate: '2025-01-14',
      priority: 'medium',
      documents: 4
    },
    {
      id: 'CLM-2025-003',
      applicant: 'Amit Patel',
      gramSabha: 'Village C',
      landSize: '7.1 acres',
      type: 'CFR',
      status: 'rejected',
      submittedDate: '2025-01-13',
      priority: 'low',
      documents: 2
    },
    {
      id: 'CLM-2025-004',
      applicant: 'Sunita Devi',
      gramSabha: 'Village A',
      landSize: '4.5 acres',
      type: 'IFR',
      status: 'pending',
      submittedDate: '2025-01-12',
      priority: 'high',
      documents: 5
    },
    {
      id: 'CLM-2025-005',
      applicant: 'Vikram Rao',
      gramSabha: 'Village D',
      landSize: '6.3 acres',
      type: 'CR',
      status: 'approved',
      submittedDate: '2025-01-11',
      priority: 'medium',
      documents: 3
    },
    {
      id: 'CLM-2025-006',
      applicant: 'Meera Joshi',
      gramSabha: 'Village E',
      landSize: '2.9 acres',
      type: 'IFR',
      status: 'pending',
      submittedDate: '2025-01-10',
      priority: 'medium',
      documents: 4
    },
    {
      id: 'CLM-2025-007',
      applicant: 'Ravi Kumar',
      gramSabha: 'Village F',
      landSize: '8.2 acres',
      type: 'CFR',
      status: 'under_review',
      submittedDate: '2025-01-09',
      priority: 'high',
      documents: 6
    },
    {
      id: 'CLM-2025-008',
      applicant: 'Kavita Sharma',
      gramSabha: 'Village G',
      landSize: '3.1 acres',
      type: 'CR',
      status: 'approved',
      submittedDate: '2025-01-08',
      priority: 'low',
      documents: 3
    }
  ];

  // Filter claims based on status and search
  const filteredClaims = mockClaims.filter(claim => {
    const matchesStatus = !statusFilter || statusFilter === 'all' || claim.status === statusFilter;
    const matchesSearch = !searchTerm ||
      claim.applicant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.gramSabha.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredClaims.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedClaims = filteredClaims.slice(startIndex, startIndex + itemsPerPage);

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      approved: { color: 'bg-green-100 text-green-800', label: 'Approved' },
      rejected: { color: 'bg-red-100 text-red-800', label: 'Rejected' },
      under_review: { color: 'bg-blue-100 text-blue-800', label: 'Under Review' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${priorityConfig[priority]}`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Claims Management</h3>
            <p className="text-sm text-gray-600 mt-1">
              {filteredClaims.length} claims found
              {statusFilter && statusFilter !== 'all' && ` • Filtered by ${statusFilter}`}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Show:</span>
            <select className="px-3 py-1 border border-gray-300 rounded-md text-sm">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Claim ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Applicant
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Gram Sabha
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Land Size
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Documents
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedClaims.map((claim, index) => (
              <motion.tr
                key={claim.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {claim.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {claim.applicant}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {claim.gramSabha}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {claim.landSize}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs font-medium">
                    {claim.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getPriorityBadge(claim.priority)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(claim.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 text-gray-400 mr-1" />
                    {claim.documents}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50">
                    <Eye className="h-4 w-4" />
                  </button>
                  {claim.status === 'pending' && (
                    <>
                      <button className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50">
                        <CheckCircle className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50">
                        <XCircle className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50">
                    <MapPin className="h-4 w-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredClaims.length)} of {filteredClaims.length} claims
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNumber = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
              return (
                <button
                  key={pageNumber}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`px-3 py-1 border rounded text-sm ${
                    currentPage === pageNumber
                      ? 'bg-[#044e2b] text-[#d4c5a9] border-[#044e2b]'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlockOfficerClaimsTable;