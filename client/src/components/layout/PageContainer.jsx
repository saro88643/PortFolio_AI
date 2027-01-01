import React from 'react';

const PageContainer = ({ children }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {children}
    </div>
  );
};

export default PageContainer;
