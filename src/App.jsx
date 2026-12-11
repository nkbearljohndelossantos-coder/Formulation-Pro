import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { MaterialsListPage } from './pages/MaterialsListPage';
import { CreateMaterialPage } from './pages/CreateMaterialPage';
import { CreateVendorPage } from './pages/CreateVendorPage';
import { CreateCompanyPage } from './pages/CreateCompanyPage';
import { CosmeticFormulatorPage } from './pages/CosmeticFormulatorPage';
import { PerfumeNoBrandPage } from './pages/PerfumeNoBrandPage';
import { PerfumeBrandPage } from './pages/PerfumeBrandPage';
import { PerfumeWorkspacePage } from './pages/PerfumeWorkspacePage';
import { FoodSupplementPage } from './pages/FoodSupplementPage';
import { BatchCalculatorPage } from './pages/BatchCalculatorPage';
import { FormulaVersionsPage } from './pages/FormulaVersionsPage';
import { FormulaComparisonPage } from './pages/FormulaComparisonPage';
import { QualityControlPage } from './pages/QualityControlPage';
import { ReportsPage } from './pages/ReportsPage';
import { UsersRolesPage } from './pages/UsersRolesPage';
import { SettingsPage } from './pages/SettingsPage';
import { CreateFormulaPage } from './pages/CreateFormulaPage';
import { CompoundingLogsPage } from './pages/CompoundingLogsPage';
import { InventoryPage } from './pages/InventoryPage';
import { MaterialLogbookPage } from './pages/MaterialLogbookPage';
import { InventoryCostingPage } from './pages/InventoryCostingPage';
import { PurchasingTicketsPage } from './pages/PurchasingTicketsPage';
import SampleRequestPage from './pages/SampleRequestPage';
import SampleRequestsListPage from './pages/SampleRequestsListPage';
import ChangePasswordPage from './pages/ChangePasswordPage';
import { PayableApprovalsPage } from './pages/PayableApprovalsPage';

// Compounding Operator Portal Pages
import { OperatorDashboardPage } from './pages/operator/OperatorDashboardPage';
import { OperatorQRScannerPage } from './pages/operator/OperatorQRScannerPage';
import { OperatorFormulaViewPage } from './pages/operator/OperatorFormulaViewPage';
import { OperatorCompoundingScreen } from './pages/operator/OperatorCompoundingScreen';
import { OperatorHistoryPage } from './pages/operator/OperatorHistoryPage';

import { ShieldAlert } from 'lucide-react';

export function App() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedBatchId, setSelectedBatchId] = useState(1);
  const [activeFormulaVersionId, setActiveFormulaVersionId] = useState(null);

  const isPerfumeUser = user?.username?.toLowerCase().includes('perfume') ||
                        user?.email?.toLowerCase().includes('perfume') ||
                        user?.role?.toLowerCase().includes('perfume');
  const isRequestor = (user?.role || '').toLowerCase().includes('requestor');
  const isInventoryAccount = user?.role === 'Inventory Account' || (user?.role || '').toLowerCase().includes('inventory');
  const isPurchasing = user?.role === 'Purchasing Department' || (user?.role || '').toLowerCase().includes('purchasing');

  useEffect(() => {
    if (user) {
      if (user.role === 'Compounding Operator') {
        setCurrentPage('operator-dashboard');
      } else if (user.role === 'QC Specialist') {
        setCurrentPage('qc-inspection');
      } else if (isRequestor) {
        setCurrentPage('sample-requests-list');
      } else if (isInventoryAccount) {
        setCurrentPage('inventory');
      } else if (isPurchasing) {
        setCurrentPage('purchasing-tickets');
      } else if (isPerfumeUser) {
        setCurrentPage('formulation-perfume-workspace');
      } else if (user.role === 'Formulation Chemist') {
        setCurrentPage('create-formula');
      } else {
        setCurrentPage('dashboard');
      }
    }
  }, [user]);

  if (!user) {
    return <LoginPage />;
  }

  const isOperator = user.role === 'Compounding Operator';
  const operatorAllowedPages = [
    'operator-dashboard',
    'operator-qr-scanner',
    'operator-formula-view',
    'operator-compounding-screen',
    'operator-history',
  ];

  const requestorAllowedPages = [
    'sample-requests-list',
    'sample-request-form',
    'change-password',
  ];

  const inventoryAllowedPages = [
    'inventory',
    'materials-list',
    'material-logbook',
    'inventory-costing',
    'create-material',
    'change-password',
  ];

  const purchasingAllowedPages = [
    'purchasing-tickets',
    'payable-approvals',
    'inventory',
    'materials-list',
    'material-logbook',
    'inventory-costing',
    'change-password',
  ];

  const isCosmeticDenied = isPerfumeUser && currentPage === 'formulation-cosmetic';
  const isDenied = (isOperator && !operatorAllowedPages.includes(currentPage)) ||
                   (isRequestor && !requestorAllowedPages.includes(currentPage)) ||
                   (isInventoryAccount && !inventoryAllowedPages.includes(currentPage)) ||
                   (isPurchasing && !purchasingAllowedPages.includes(currentPage)) ||
                   isCosmeticDenied;

  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return { title: 'Dashboard', subtitle: 'Manufacturing KPIs & Formulation Overview' };
      case 'materials-list': return { title: 'Material Master List', subtitle: 'Raw Material Ingredients' };
      case 'inventory': return { title: 'Inventory Management System', subtitle: 'Raw Materials, Packaging, Finished Goods & Material Rejections' };
      case 'material-logbook': return { title: 'Material Logbook', subtitle: 'Audit Ledger of Materials In & Out' };
      case 'inventory-costing': return { title: 'Inventory Costing & Valuation Dashboard', subtitle: 'Financial Breakdown & Itemized Valuation for Active Stock & Rejections' };
      case 'purchasing-tickets': return { title: 'Purchasing Rejection Tickets Portal', subtitle: 'QA Receiving Rejection Reports, Evidence Photos & Decision Engine' };
      case 'create-material': return { title: 'Create Material', subtitle: 'New Master Ingredient Entry' };
      case 'create-vendor': return { title: 'Create Vendor', subtitle: 'Master Vendor & Supplier Registration' };
      case 'create-company': return { title: 'Create Company', subtitle: 'Master Company & Entity Registration' };
      case 'create-formula': return { title: 'Create Formula', subtitle: 'New Master Formulation Entry' };
      case 'formulation-cosmetic': return { title: 'Cosmetic Formulation', subtitle: 'Phase A-C, pH & Viscosity Specs' };
      case 'formulation-perfume-workspace': return { title: 'Perfume Formulation Workspace', subtitle: 'Isolated Perfume R&D Hub — Brand Conversion Engine, Presets, Maceration & Calculations' };
      case 'formulation-perfume-no-brand': return { title: 'Perfume – No Brand', subtitle: 'Generic Base & Maceration Controls' };
      case 'formulation-perfume-brand': return { title: 'Perfume – Brand', subtitle: 'Brand Formula & Conversion Engine' };
      case 'formulation-supplement': return { title: 'Food Supplement', subtitle: 'Capsules, Tablets & q.s. Math' };
      case 'batch-calculator': return { title: 'Batch Calculator', subtitle: 'Density-Aware Target Batch Scaling' };
      case 'formula-versions': return { title: 'Formula Versions', subtitle: 'Version Lineage & Read-Only Locks' };
      case 'formula-comparison': return { title: 'Formula Comparison', subtitle: 'Side-by-Side Version Diff Tool' };
      case 'qc-inspection': return { title: 'Quality Control Hub', subtitle: 'QC Inspection & Batch Release Sign-Off' };
      case 'compounding-logs': return { title: 'Compounding Code Storage & Repository', subtitle: 'Registry of Used CP-XXXX Codes, Audit Logs & Comparison Tool' };
      case 'sample-request-form': return { title: 'Sample Request Form', subtitle: 'Client Product Sample Request Specification & Intake Form' };
      case 'sample-requests-list': return { title: 'Sample Requests Repository', subtitle: 'Client Sample Requests, Review & Approval Hub' };
      case 'payable-approvals': return { title: 'Payable Approvals', subtitle: 'NKB Developer API — Cheque Disbursements & COO Approvals' };
      case 'operator-dashboard': return { title: 'Compounding Portal', subtitle: 'Shop-Floor Production Execution Station' };
      case 'operator-qr-scanner': return { title: 'QR Scanner', subtitle: 'Formula & Batch QR Code Verification' };
      case 'operator-formula-view': return { title: 'Formula View', subtitle: 'Approved Formulation Specs & Safety Protocols' };
      case 'operator-compounding-screen': return { title: 'MES Step Execution', subtitle: 'Live Scale Weighing & Step Confirmation' };
      case 'operator-history': return { title: 'Production History', subtitle: 'Signed Audit Logs & Execution History' };
      case 'reports': return { title: 'Reports', subtitle: 'PDF & Excel export hub' };
      case 'users-roles': return { title: 'Users & Roles', subtitle: 'Role-Based Access Control' };
      case 'settings': return { title: 'Settings', subtitle: 'Tolerances & Precision Settings' };
      case 'change-password': return { title: 'Change Password', subtitle: 'Update User Account Login Credentials' };
      default: return { title: 'Enterprise Formulation Management System', subtitle: '' };
    }
  };

  const { title, subtitle } = getPageTitle();

  return (
    <div className="flex flex-col lg:flex-row h-[100dvh] overflow-hidden bg-slate-50 text-slate-900 font-sans">
      {/* Dark Sidebar Only */}
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Light Theme Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50">
        <Header title={title} subtitle={subtitle} setCurrentPage={setCurrentPage} />
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50 text-slate-900 pb-24 lg:pb-0">
          {isDenied ? (
            <div className="p-8 max-w-xl mx-auto mt-12 text-center space-y-4">
              <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-3xl flex items-center justify-center mx-auto">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Access Denied (HTTP 403 Forbidden)</h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                {isInventoryAccount
                  ? 'Inventory Accounts are restricted strictly to Inventory Management and Material Master Data.'
                  : 'Compounding Operators are barred from accessing R&D Formulation Master Data, Material Master, Costing, Settings, or User Management.'}
              </p>
              <button
                onClick={() => setCurrentPage(isInventoryAccount ? 'inventory' : 'operator-dashboard')}
                className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                {isInventoryAccount ? 'Return to Inventory Management' : 'Return to Compounding Dashboard'}
              </button>
            </div>
          ) : (
            <>
              {currentPage === 'dashboard' && <DashboardPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'materials-list' && <MaterialsListPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'inventory' && <InventoryPage />}
              {currentPage === 'material-logbook' && <MaterialLogbookPage />}
              {currentPage === 'inventory-costing' && <InventoryCostingPage />}
              {currentPage === 'purchasing-tickets' && <PurchasingTicketsPage />}
              {currentPage === 'create-material' && <CreateMaterialPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'create-vendor' && <CreateVendorPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'create-company' && <CreateCompanyPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'create-formula' && (
                <CreateFormulaPage
                  setCurrentPage={setCurrentPage}
                  onFormulaCreated={(createdData) => {
                    const vId = createdData?.version_id || createdData?.data?.version_id;
                    if (vId) {
                      setActiveFormulaVersionId(vId);
                    }
                  }}
                />
              )}
              {currentPage === 'formulation-cosmetic' && (
                <CosmeticFormulatorPage
                  setCurrentPage={setCurrentPage}
                  initialVersionId={activeFormulaVersionId}
                  onClearInitialVersion={() => setActiveFormulaVersionId(null)}
                />
              )}
              {currentPage === 'formulation-perfume-workspace' && <PerfumeWorkspacePage setCurrentPage={setCurrentPage} setSelectedBatchId={setSelectedBatchId} />}
              {currentPage === 'formulation-perfume-no-brand' && <PerfumeNoBrandPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'formulation-perfume-brand' && <PerfumeBrandPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'formulation-supplement' && <FoodSupplementPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'batch-calculator' && <BatchCalculatorPage setCurrentPage={setCurrentPage} setSelectedBatchId={setSelectedBatchId} />}
              {currentPage === 'formula-versions' && <FormulaVersionsPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'formula-comparison' && <FormulaComparisonPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'qc-inspection' && <QualityControlPage />}
              {currentPage === 'compounding-logs' && <CompoundingLogsPage setCurrentPage={setCurrentPage} setSelectedBatchId={setSelectedBatchId} />}
              {currentPage === 'sample-request-form' && <SampleRequestPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'sample-requests-list' && <SampleRequestsListPage setCurrentPage={setCurrentPage} />}
              {currentPage === 'payable-approvals' && <PayableApprovalsPage />}

              {/* Operator Portal Views */}
              {currentPage === 'operator-dashboard' && (
                <OperatorDashboardPage setCurrentPage={setCurrentPage} setSelectedBatchId={setSelectedBatchId} />
              )}
              {currentPage === 'operator-qr-scanner' && (
                <OperatorQRScannerPage setCurrentPage={setCurrentPage} setSelectedBatchId={setSelectedBatchId} />
              )}
              {currentPage === 'operator-formula-view' && (
                <OperatorFormulaViewPage setCurrentPage={setCurrentPage} batchId={selectedBatchId} setSelectedBatchId={setSelectedBatchId} />
              )}
              {currentPage === 'operator-compounding-screen' && (
                <OperatorCompoundingScreen setCurrentPage={setCurrentPage} batchId={selectedBatchId} />
              )}
              {currentPage === 'operator-history' && (
                <OperatorHistoryPage />
              )}

              {currentPage === 'reports' && <ReportsPage />}
              {currentPage === 'users-roles' && <UsersRolesPage />}
              {currentPage === 'settings' && <SettingsPage />}
              {currentPage === 'change-password' && <ChangePasswordPage />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
