// Simple PDF export using browser's print functionality
// For production, consider using jsPDF or react-pdf

export const exportToPDF = (reportData) => {
  // Add print-specific styles
  const style = document.createElement('style');
  style.innerHTML = `
    @media print {
      body * {
        visibility: hidden;
      }
      #report-content, #report-content * {
        visibility: visible;
      }
      #report-content {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
      }
      .print\\:hidden {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  // Trigger print dialog
  window.print();

  // Remove style after printing
  setTimeout(() => {
    document.head.removeChild(style);
  }, 1000);
};

export const generatePDFData = (teamA, teamB, teamAStats, teamBStats, prediction) => {
  return {
    title: `Scout Report: ${teamA.name} vs ${teamB.name}`,
    generatedAt: new Date().toISOString(),
    teams: {
      teamA: {
        name: teamA.name,
        stats: teamAStats
      },
      teamB: {
        name: teamB.name,
        stats: teamBStats
      }
    },
    prediction: prediction
  };
};
