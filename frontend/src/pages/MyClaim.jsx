import {
    CheckCircleIcon,
    ClockIcon,
    CloudArrowUpIcon,
    DocumentTextIcon,
    ExclamationTriangleIcon,
    MapPinIcon as LocationMarkerIcon,
    BuildingOfficeIcon as OfficeBuildingIcon,
    PaperClipIcon,
    UserGroupIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import ClaimStatusCard from "../components/communityUsersDashboard/ClaimStatusCard";

const initialDocuments = [
  {
    id: 1,
    name: "Aadhaar Card",
    status: "Verified",
    uploadedOn: "2025-08-15",
    type: "Identity Proof",
    file: null,
    required: true,
  },
  {
    id: 2,
    name: "Land Possession Evidence",
    status: "Under Review",
    uploadedOn: "2025-08-20",
    type: "Land Document",
    file: null,
    required: true,
  },
  {
    id: 3,
    name: "Community Certificate",
    status: "Verified",
    uploadedOn: "2025-08-18",
    type: "Community Proof",
    file: null,
    required: true,
  },
  {
    id: 4,
    name: "Forest Dwelling Proof",
    status: "Pending Upload",
    uploadedOn: "-",
    type: "Residence Proof",
    file: null,
    required: true,
  },
];

const timeline = [
  {
    id: 1,
    title: "Application Submitted",
    date: "2025-08-15",
    description: "Initial application submitted with basic documents",
    icon: DocumentTextIcon,
    status: "completed",
  },
  {
    id: 2,
    title: "Gram Sabha Verification",
    date: "2025-08-25",
    description: "Scheduled for next Gram Sabha meeting",
    icon: UserGroupIcon,
    status: "in-progress",
  },
  {
    id: 3,
    title: "GIS Survey",
    date: "Pending",
    description: "Land mapping survey to be conducted",
    icon: LocationMarkerIcon,
    status: "pending",
  },
  {
    id: 4,
    title: "District Level Committee",
    date: "Pending",
    description: "Final verification and approval",
    icon: OfficeBuildingIcon,
    status: "pending",
  },
];

export default function MyClaim() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedDocumentType, setSelectedDocumentType] = useState("");
  const [notifications, setNotifications] = useState([]);
  const fileInputRef = useRef(null);

  // Simulate API calls
  const fetchClaimStatus = async () => {
    // Simulate API call to fetch claim status
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      currentStep: 2,
      lastUpdated: new Date(),
      documents: documents
    };
  };

  const updateDocumentStatus = async (documentId, status) => {
    // Simulate API call to update document status
    await new Promise(resolve => setTimeout(resolve, 500));
    setDocuments(prev => prev.map(doc =>
      doc.id === documentId ? { ...doc, status } : doc
    ));
  };

  // Simulate periodic status updates
  useEffect(() => {
    const interval = setInterval(async () => {
      // Simulate random status updates for documents under review
      const underReviewDocs = documents.filter(doc => doc.status === 'Under Review');
      if (underReviewDocs.length > 0 && Math.random() < 0.3) {
        const randomDoc = underReviewDocs[Math.floor(Math.random() * underReviewDocs.length)];
        await updateDocumentStatus(randomDoc.id, 'Verified');
        addNotification(`Document "${randomDoc.name}" has been verified!`, 'success');
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [documents]);

  const handleFileUpload = async (event, documentId) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      addNotification('Invalid file type. Please upload PDF, JPG, or PNG files.', 'error');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      addNotification('File size too large. Please upload files smaller than 5MB.', 'error');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Update document status
    setDocuments(prev => prev.map(doc =>
      doc.id === documentId
        ? {
            ...doc,
            status: "Under Review",
            uploadedOn: new Date().toISOString().split('T')[0],
            file: file
          }
        : doc
    ));

    setIsUploading(false);
    setUploadProgress(0);
    addNotification(`Successfully uploaded ${file.name}`, 'success');
  };

  const addNotification = (message, type) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verified':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'Under Review':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'Pending Upload':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Pending Upload':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const completedDocuments = documents.filter(doc => doc.status === 'Verified').length;
  const totalDocuments = documents.length;
  const uploadProgressPercent = (completedDocuments / totalDocuments) * 100;

  return (
    <div className="space-y-8">
      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="fixed top-4 right-4 z-50 space-y-2">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`p-4 rounded-lg shadow-lg max-w-sm ${
                notification.type === 'success'
                  ? 'bg-green-100 border border-green-400 text-green-700 dark:bg-green-900 dark:border-green-600 dark:text-green-200'
                  : notification.type === 'error'
                  ? 'bg-red-100 border border-red-400 text-red-700 dark:bg-red-900 dark:border-red-600 dark:text-red-200'
                  : 'bg-blue-100 border border-blue-400 text-blue-700 dark:bg-blue-900 dark:border-blue-600 dark:text-blue-200'
              }`}
            >
              <div className="flex items-center">
                {notification.type === 'success' && <CheckCircleIcon className="h-5 w-5 mr-2" />}
                {notification.type === 'error' && <ExclamationTriangleIcon className="h-5 w-5 mr-2" />}
                <p className="text-sm">{notification.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Page Header */}
      <div className="bg-bg-1 px-4 sm:px-6 py-6 sm:py-8 rounded-b-lg shadow-md mb-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            My Claim Details
          </h1>
          <p className="text-white/90">
            Track your claim progress and manage documents
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        {/* Left Column - Status and Timeline */}
        <div className="space-y-8">
          <ClaimStatusCard claimId="FRA-2025-001" />

          {/* Timeline */}
          <div className="card">
            <div className="section-heading mb-4 -mx-6 -mt-6">
              <h2 className="text-lg font-semibold">Claim Timeline</h2>
            </div>
            <div className="relative border-l-2 border-gray-200 ml-6 space-y-8">
              {timeline.map((item) => (
                <div key={item.id} className="relative pl-10">
                  {/* Icon */}
                  <span className={`absolute -left-[22px] flex items-center justify-center w-10 h-10 rounded-full ${
                    item.status === 'completed' ? 'bg-green-500' :
                    item.status === 'in-progress' ? 'bg-numbering' : 'bg-gray-300'
                  }`}>
                    <item.icon className="h-5 w-5 text-white" />
                  </span>
                  {/* Content */}
                  <h3 className={`text-lg font-medium ${
                    item.status === 'completed' ? 'text-gray-500 line-through' : 'text-heading'
                  }`}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.date}</p>
                  <p className="mt-1 text-sm">{item.description}</p>
                  {item.status === 'in-progress' && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-numbering/10 text-numbering mt-1">
                      In Progress
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Documents */}
        <div className="space-y-8">
          {/* Document Progress */}
          <div className="card">
            <div className="section-heading mb-4 -mx-6 -mt-6">
              <h2 className="text-lg font-semibold">Document Progress</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Completion</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{completedDocuments}/{totalDocuments} documents</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-numbering h-2 rounded-full transition-all duration-500"
                  style={{ width: `${uploadProgressPercent}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                {Math.round(uploadProgressPercent)}% complete
              </p>
            </div>
          </div>

          <div className="card">
            <div className="section-heading mb-4 -mx-6 -mt-6">
              <h2 className="text-lg font-semibold">Document Checklist</h2>
            </div>
            <div className="space-y-4">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(doc.status)}
                    <div>
                      <h3 className="font-medium">{doc.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Type: {doc.type}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Uploaded: {doc.uploadedOn}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(doc.status)}`}>
                      {doc.status}
                    </span>
                    {doc.status === 'Pending Upload' && (
                      <div>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={(e) => handleFileUpload(e, doc.id)}
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isUploading}
                          className="text-numbering hover:text-bg-1 disabled:opacity-50"
                        >
                          <CloudArrowUpIcon className="h-5 w-5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Upload Progress */}
            {isUploading && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-700">Uploading...</span>
                  <span className="text-sm text-blue-600">{uploadProgress}%</span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Upload New Document Button */}
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
            >
              <PaperClipIcon className="h-5 w-5" />
              Upload New Document
            </button>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Upload New Document</h3>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Document Type
                  </label>
                  <select
                    value={selectedDocumentType}
                    onChange={(e) => setSelectedDocumentType(e.target.value)}
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-bg-1 focus:ring-bg-1"
                  >
                    <option value="">Select document type</option>
                    <option value="additional-proof">Additional Proof</option>
                    <option value="supporting-document">Supporting Document</option>
                    <option value="legal-document">Legal Document</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select File
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        // Handle new document upload
                        addNotification(`Document "${file.name}" uploaded successfully!`, 'success');
                        setShowUploadModal(false);
                      }
                    }}
                    className="w-full border-gray-300 rounded-md shadow-sm focus:border-bg-1 focus:ring-bg-1"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Supported formats: PDF, JPG, PNG (Max 5MB)
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (selectedDocumentType) {
                      addNotification('Document uploaded successfully!', 'success');
                      setShowUploadModal(false);
                    } else {
                      addNotification('Please select a document type', 'error');
                    }
                  }}
                  className="btn-primary flex-1"
                >
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
