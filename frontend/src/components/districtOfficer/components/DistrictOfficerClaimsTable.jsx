import { AnimatePresence, motion } from 'framer-motion';
import {
    CheckCircle,
    ChevronDown,
    ChevronRight,
    Eye,
    FileText,
    MapPin,
    User,
    XCircle
} from 'lucide-react';
import React, { useState } from 'react';

const DistrictOfficerClaimsTable = ({ statusFilter, onStatusFilter }) => {
  const [expandedRows, setExpandedRows] = useState({});
  const [selectedClaims, setSelectedClaims] = useState([]);

  const claims = [
    {
      id: 'FRA/MP/RAT/2024/001',
      applicant: 'Ram Prasad Sharma',
      gramSabha: 'Bhadwasa',
      block: 'Sailana',
      landSize: '2.5 acres',
      claimType: 'IFR',
      currentStatus: 'district-review',
      submittedDate: '2024-01-15',
      priority: 'high',
      documents: ['land_patta', 'identity_proof', 'gram_sabha_resolution'],
      remarks: 'Land verification completed. Awaiting district approval.',
      timeline: [
        { stage: 'Submitted', date: '2024-01-15', status: 'completed' },
        { stage: 'Gram Sabha Verification', date: '2024-01-20', status: 'completed' },
        { stage: 'Block Review', date: '2024-01-25', status: 'completed' },
        { stage: 'District Review', date: '2024-01-30', status: 'current' }
      ]
    },
    {
      id: 'FRA/MP/RAT/2024/002',
      applicant: 'Sita Bai',
      gramSabha: 'Piploda',
      block: 'Ratlam',
      landSize: '1.8 acres',
      claimType: 'CR',
      currentStatus: 'district-review',
      submittedDate: '2024-01-18',
      priority: 'medium',
      documents: ['land_patta', 'identity_proof'],
      remarks: 'Additional documents required for forest boundary verification.',
      timeline: [
        { stage: 'Submitted', date: '2024-01-18', status: 'completed' },
        { stage: 'Gram Sabha Verification', date: '2024-01-22', status: 'completed' },
        { stage: 'Block Review', date: '2024-01-28', status: 'completed' },
        { stage: 'District Review', date: '2024-02-01', status: 'current' }
      ]
    },
    {
      id: 'FRA/MP/RAT/2024/003',
      applicant: 'Mohan Lal',
      gramSabha: 'Dhodhar',
      block: 'Alot',
      landSize: '3.2 acres',
      claimType: 'CFR',
      currentStatus: 'district-review',
      submittedDate: '2024-01-20',
      priority: 'low',
      documents: ['land_patta', 'identity_proof', 'forest_rights_cert'],
      remarks: 'Community forest rights claim. All documents verified.',
      timeline: [
        { stage: 'Submitted', date: '2024-01-20', status: 'completed' },
        { stage: 'Gram Sabha Verification', date: '2024-01-25', status: 'completed' },
        { stage: 'Block Review', date: '2024-01-30', status: 'completed' },
        { stage: 'District Review', date: '2024-02-02', status: 'current' }
      ]
    }
  ];

  const filteredClaims = claims.filter(claim => {
    if (statusFilter === 'all') return true;
    return claim.currentStatus === statusFilter;
  });

  const toggleRowExpansion = (claimId) => {
    setExpandedRows(prev => ({
      ...prev,
      [claimId]: !prev[claimId]
    }));
  };

  const handleClaimAction = (claimId, action) => {
    console.log(`Action: ${action} for claim: ${claimId}`);
    // Handle approve, reject, view docs, etc.
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'district-review': return 'bg-[#d4c5a9]/20 text-[#044e2b] border border-[#d4c5a9]/50';
      case 'approved': return 'bg-[#044e2b]/10 text-[#044e2b] border border-[#044e2b]/30';
      case 'rejected': return 'bg-[#8b4513]/10 text-[#8b4513] border border-[#8b4513]/30';
      default: return 'bg-[#d4c5a9]/10 text-[#044e2b] border border-[#d4c5a9]/30';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-[#8b4513]/10 text-[#8b4513] border border-[#8b4513]/30';
      case 'medium': return 'bg-[#d4c5a9]/20 text-[#044e2b] border border-[#d4c5a9]/50';
      case 'low': return 'bg-[#044e2b]/10 text-[#044e2b] border border-[#044e2b]/30';
      default: return 'bg-[#d4c5a9]/10 text-[#044e2b] border border-[#d4c5a9]/30';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-[#d4c5a9]/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-[#044e2b]" />
            <h2 className="text-xl font-bold text-[#044e2b]">
              Claims Management
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilter(e.target.value)}
              className="px-4 py-2 border border-[#d4c5a9]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#044e2b] focus:border-transparent bg-white"
            >
              <option value="all">All Claims</option>
              <option value="district-review">Pending Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            <div className="text-sm text-gray-600">
              Showing {filteredClaims.length} of {claims.length} claims
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Claim Details
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type & Size
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredClaims.map((claim) => (
              <React.Fragment key={claim.id}>
                <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => toggleRowExpansion(claim.id)}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <button className="mr-3">
                        {expandedRows[claim.id] ? (
                          <ChevronDown className="h-4 w-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        )}
                      </button>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {claim.id}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {claim.applicant}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{claim.gramSabha}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {claim.block} Block
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{claim.claimType}</div>
                    <div className="text-sm text-gray-500">{claim.landSize}</div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(claim.currentStatus)}`}>
                      {claim.currentStatus.replace('-', ' ').toUpperCase()}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(claim.priority)}`}>
                      {claim.priority.toUpperCase()}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClaimAction(claim.id, 'approve');
                        }}
                        className="text-[#044e2b] hover:text-[#0a5a35] p-1 rounded hover:bg-[#044e2b]/10"
                        title="Approve"
                      >
                        <CheckCircle className="h-5 w-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClaimAction(claim.id, 'reject');
                        }}
                        className="text-[#8b4513] hover:text-[#654321] p-1 rounded hover:bg-[#8b4513]/10"
                        title="Reject"
                      >
                        <XCircle className="h-5 w-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClaimAction(claim.id, 'view');
                        }}
                        className="text-[#044e2b] hover:text-[#0a5a35] p-1 rounded hover:bg-[#044e2b]/10"
                        title="View Details"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClaimAction(claim.id, 'gis');
                        }}
                        className="text-[#d4c5a9] hover:text-[#b8a383] p-1 rounded hover:bg-[#d4c5a9]/20"
                        title="Open GIS"
                      >
                        <MapPin className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Expanded Row */}
                <AnimatePresence>
                  {expandedRows[claim.id] && (
                    <motion.tr
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-gray-50"
                    >
                      <td colSpan="6" className="px-6 py-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Claim Timeline */}
                          <div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-3">Claim Journey</h4>
                            <div className="space-y-2">
                              {claim.timeline.map((step, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                  <div className={`w-3 h-3 rounded-full ${
                                    step.status === 'completed' ? 'bg-[#044e2b]' :
                                    step.status === 'current' ? 'bg-[#d4c5a9]' : 'bg-[#d4c5a9]/50'
                                  }`}></div>
                                  <div className="flex-1">
                                    <div className="text-sm text-gray-800">{step.stage}</div>
                                    <div className="text-xs text-gray-500">{step.date}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Documents & Actions */}
                          <div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-3">Documents</h4>
                            <div className="space-y-2 mb-4">
                              {claim.documents.map((doc, index) => (
                                <div key={index} className="flex items-center space-x-2 text-sm">
                                  <FileText className="h-4 w-4 text-gray-400" />
                                  <span className="text-gray-700">{doc.replace('_', ' ').toUpperCase()}</span>
                                </div>
                              ))}
                            </div>

                            <div className="border-t pt-4">
                              <h4 className="text-sm font-semibold text-gray-800 mb-2">Remarks</h4>
                              <p className="text-sm text-gray-600">{claim.remarks}</p>
                            </div>

                            <div className="mt-4 flex space-x-2">
                              <button className="bg-[#044e2b] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#0a5a35] transition-colors">
                                View Full Details
                              </button>
                              <button className="border border-[#044e2b] text-[#044e2b] px-4 py-2 rounded-lg text-sm hover:bg-[#044e2b] hover:text-white transition-colors">
                                Open GIS Map
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing 1 to {filteredClaims.length} of {claims.length} claims
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">
              Previous
            </button>
            <button className="px-3 py-1 text-sm bg-[#044e2b] text-white rounded">
              1
            </button>
            <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">
              2
            </button>
            <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistrictOfficerClaimsTable;