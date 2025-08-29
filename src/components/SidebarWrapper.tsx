'use client';

import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Sidebar } from './Sidebar';

interface SidebarWrapperProps {
  children: React.ReactNode;
}

export const SidebarWrapper: React.FC<SidebarWrapperProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar open={sidebarOpen} onToggle={toggleSidebar} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { xs: 0, md: '280px' }, // Offset for sidebar width
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
